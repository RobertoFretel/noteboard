---
title: Markdown in azione
date: 2026-12-20
---

Questa pagina serve a verificare che il componente `Markdown` renda tutto correttamente: elenchi, tabelle, citazioni e blocchi di codice.

## Liste

- Elemento uno
- Elemento due
  - Annidato A
  - Annidato B
- Elemento tre

1. Primo
2. Secondo
3. Terzo

## Tabella

| Strumento | Ruolo | Note |
| --- | --- | --- |
| Bun | Runtime e bundler | veloce |
| React 19 | Rendering UI | `renderToString` |
| Astryx | Design system | 180 componenti |

## Codice

```ts
function slugify(title: string): string {
  return title
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-");
}
```

## Citazioni

> La semplicità è la sofisticazione definitiva.

### Riferimenti interni

Il titolo di questa sezione genera un anchor: puoi linkarla da altre note con un link normale.