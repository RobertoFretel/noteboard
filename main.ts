import { rm, mkdir } from "node:fs/promises";
import { join, resolve } from "path";
import { loadPosts, toPageLinks } from "./src/lib/posts";
import { renderPostPage, renderIndexPage, renderNotFoundPage } from "./src/render";
import { c } from "./src/lib/cli";

const contentDir = resolve("./content");
const outRoot = resolve("./dist");
const cssEntry = resolve("./src/assets/app.css");

export interface BuildResult {
  noteCount: number;
  durationMs: number;
}

async function embeddedStyles(): Promise<Blob | null> {
  const files = (Bun as unknown as { embeddedFiles?: Record<string, Blob> }).embeddedFiles;
  if (files == null) return null;
  for (const blob of Object.values(files)) {
    if (!(blob instanceof Blob) || blob.size === 0) continue;
    const head = await blob.slice(0, 64).text();
    // Il CSS bundizzato di Astryx inizia con le dichiarazioni @layer
    if (head.includes("@layer")) return blob;
  }
  return null;
}

async function buildStyles(report: (line: string) => void): Promise<void> {
  const embedded = await embeddedStyles();
  if (embedded != null) {
    // Eseguibile compilato: usa il CSS incorporato a tempo di compile,
    // senza bisogno di src/ o node_modules a runtime.
    const assetsDir = join(outRoot, "assets");
    await mkdir(assetsDir, { recursive: true });
    const outPath = join(assetsDir, "app.css");
    await Bun.write(outPath, embedded);
    report(`${c.green("✔")} CSS incorporato ${c.dim(`(${embedded.size} bytes)`)}`);
    return;
  }

  // Dev: compila il CSS dalle sorgenti
  const result = await Bun.build({
    entrypoints: [cssEntry],
    outdir: join(outRoot, "assets"),
    target: "browser",
    minify: true,
  });

  if (!result.success) {
    const logs = result.logs.map((log) => String(log)).join("\n");
    throw new Error(`Build CSS fallita:\n${logs}`);
  }

  const css = result.outputs.find((output) => output.path.endsWith(".css"));
  if (css == null) {
    throw new Error("Build CSS: nessun file CSS generato.");
  }
  report(`${c.green("✔")} CSS bundlato ${c.dim(`(${css.size} bytes)`)}`);
}

export async function build(
  report: (line: string) => void = (line) => console.log(line),
): Promise<BuildResult> {
  const startedAt = Date.now();

  await rm(outRoot, { recursive: true, force: true });
  await mkdir(outRoot, { recursive: true });

  await buildStyles(report);

  const posts = await loadPosts(contentDir);
  const pages = toPageLinks(posts);

  for (const post of posts) {
    const outDir = join(outRoot, post.slug);
    await mkdir(outDir, { recursive: true });
    await Bun.write(join(outDir, "index.html"), renderPostPage(post, pages));
    report(`${c.green("✔")} ${c.cyan(post.url)} ${c.dim(post.title)}`);
  }

  await Bun.write(join(outRoot, "index.html"), renderIndexPage(posts));
  report(`${c.green("✔")} ${c.cyan("/")} ${c.dim("indice")}`);

  await Bun.write(join(outRoot, "404.html"), renderNotFoundPage());
  report(`${c.green("✔")} ${c.dim("404.html")}`);

  const durationMs = Date.now() - startedAt;
  report(
    `${c.green("✔")} Build completata: ${c.bold(`${posts.length} note`)} ${c.dim(`in ${durationMs} ms`)}`,
  );

  return { noteCount: posts.length, durationMs };
}

if (import.meta.main) {
  try {
    await build();
  } catch (error) {
    console.error(c.red(`✖ ${error instanceof Error ? error.message : String(error)}`));
    process.exit(1);
  }
}