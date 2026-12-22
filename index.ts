import { watch } from "node:fs";
import { mkdir } from "node:fs/promises";
import { resolve } from "path";
import { build } from "./main";
import { startServer } from "./serve";
import { c, setStatus } from "./src/lib/cli";

const contentDir = resolve("./content");
const PORT = Number(process.env.PORT ?? 3000);
const url = `http://localhost:${PORT}`;

function time(): string {
  return new Date().toLocaleTimeString("it-IT");
}

function message(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

console.log(`${c.bold("noteboard")} ${c.dim("· dev — watcher + server")}`);

// 1. Build iniziale
let noteCount: number | null = null;
try {
  const result = await build(setStatus);
  noteCount = result.noteCount;
} catch (error) {
  setStatus(c.red(`✖ Build iniziale fallita: ${message(error)}`));
}

// 2. Server web sempre attivo (served da disco: le rebuild sono subito visibili)
startServer(PORT);

if (noteCount != null) {
  setStatus(
    `${c.green("●")} ${c.cyan(url)} ${c.dim(`— in ascolto su content/*.md · ${noteCount} note`)}`,
  );
} else {
  setStatus(c.red(`✖ Build iniziale fallita — server attivo su ${url}`));
}

// 3. Watcher su content/*.md
let building = false;
let queued = false;
let debounce: ReturnType<typeof setTimeout> | null = null;

async function rebuild(trigger: string): Promise<void> {
  if (building) {
    queued = true;
    return;
  }
  building = true;
  setStatus(`${c.yellow("⧗")} Ricostruisco: ${c.cyan(trigger)} ${c.dim(time())}`);
  try {
    const result = await build(setStatus);
    setStatus(
      `${c.green("✔")} ${result.noteCount} note in ${result.durationMs} ms ${c.dim(time())}`,
    );
  } catch (error) {
    setStatus(c.red(`✖ Build fallita: ${message(error)}`));
  } finally {
    building = false;
    if (queued) {
      queued = false;
      void rebuild("eventi in coda");
    }
  }
}

await mkdir(contentDir, { recursive: true });
watch(contentDir, (_event, filename) => {
  if (typeof filename !== "string" || !filename.endsWith(".md")) return;
  if (debounce != null) clearTimeout(debounce);
  debounce = setTimeout(() => {
    debounce = null;
    void rebuild(filename);
  }, 150);
});