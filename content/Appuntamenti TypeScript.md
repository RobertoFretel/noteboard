---
title: Appuntamenti TypeScript
date: 2026-12-15
---

Note sparse sugli ultimi appunti con TypeScript. Il nome del file ha gli accenti: lo slug viene generato automaticamente senza diacritici.

## Cose da ricordare

- `satisfies` valida il tipo senza widenare l'infenza
- Le `template literal types` sono utilissime per le route API
- `noUncheckedIndexedAccess` è painful ma salvavita

## Esempio

```ts
type Status = "idle" | "busy" | "done";

const config = {
  retries: 3,
  status: "busy" as Status,
} satisfies { retries: number; status: Status };
```

Da rivedere: i decorators e cosa passano davvero in TypeScript 5+.