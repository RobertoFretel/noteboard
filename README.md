# noteboard

Static site generator: prende i markdown da `content/` e genera pagine HTML statiche, renderizzate server-side con React 19 e i componenti [Astryx](https://astryx.dev) (tema *neutral*). Nessun JavaScript client: il sito è 100% statico.

## Struttura

```
content/            # le note (file .md con frontmatter)
main.ts             # build SSG: content/ → dist/
index.ts            # dev: watcher su content/ + server sempre attivo
serve.ts            # server statico per dist/ (Elysia)
src/
  pages/            # componenti pagina: PostPage, IndexPage, NotFoundPage
  components/       # Document (html/head/body) e SiteNav (sidebar)
  lib/              # frontmatter, caricamento post, UI da terminale
  assets/app.css    # entry CSS (reset + astryx + tema + font)
  astryx-themes.ts  # modulo tema generato da `astryx theme add`
dist/               # output della build (ignorato da git)
```

## Script

| Comando | Cosa fa |
|---|---|
| `bun run build` | genera `dist/` da `content/` ed esce |
| `bun run dev` | build + watcher + server su `http://localhost:3000` (porta via env `PORT`) |
| `bun run start` | serve `dist/` senza watcher |
| `bun run compile` | binario standalone `./noteboard` con CSS incorporato |
| `bun run typecheck` | typecheck con il checker di Bun |

In dev, ogni modifica/aggiunta/cancellazione in `content/` triggera una rebuild: il server serve da disco, quindi basta un normale F5 (header `no-store`).

## Scrivere una nota

Ogni file `.md` in `content/` diventa una pagina in `dist/<slug>/`. Frontmatter supportato:

```markdown
---
title: Titolo della nota   # default: nome del file
date: 2026-12-22           # ordinamento decrescente, formattato in italiano
draft: true                # true → la nota non viene pubblicata
slug: mio-slug             # default: slug del nome file (accenti rimossi)
---

Il markdown qui dentro viene renderizzato dal componente `Markdown` di Astryx.
```

Vengono generati anche `dist/index.html` (indice con tutte le note) e `dist/404.html`.

## Binario standalone

```bash
bun run compile   # → ./noteboard (Linux x64, ~160 MB, include il runtime Bun)
./noteboard       # build + watcher + server, come `bun run dev`
```

Il binario ha il CSS incorporato: a runtime gli serve **solo** la cartella `content/` (niente `node_modules`, niente `src/`). Va lanciato dalla directory del progetto. Se cambi il CSS o il tema, ricompila.

## Tecnologie

- [Bun](https://bun.com) — runtime, bundler, typechecker
- React 19 — `renderToString` per il rendering server-side
- [Astryx](https://astryx.dev) — 180 componenti, tema neutral, CSS prebuilt con font inline
- Elysia — server statico in dev e preview