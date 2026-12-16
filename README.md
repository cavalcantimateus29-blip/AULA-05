# PTAC2 — Aula 05: Event Loop

Trabalho da Aula 05 de PTAC2 (Programação e Tecnologias para Aplicações Cliente 2), feito com React + Vite. Cada exercício fica no seu arquivo em `src/aula05/`, com a ordem prevista escrita em comentário antes de rodar. Na tela, cada cartão mostra a previsão e o botão "Rodar e conferir" mostra a ordem real (também vai para o console).

## Como rodar

```bash
npm install
npm run dev
```

Depois abra o endereço que o Vite mostrar no terminal (normalmente http://localhost:5173).

## Exercícios e previsões

1. **exercicio1.js** — `console.log("A")`, `setTimeout` de 0 ms com "B", `console.log("C")`. Previsão: **A → C → B**, porque o callback espera a pilha esvaziar.
2. **exercicio2.js** — dois `setTimeout` (200 ms e 0 ms) entre logs síncronos. Previsão: **início → fim → rápido (0 ms) → lento (200 ms)**.
3. **exercicio3.js** — síncrono, `setTimeout(..., 0)` e `Promise.resolve().then()` com dois `.then` encadeados. Previsão: **1 → 4 → 2 → 3 → 5**, respeitando síncrono > microtask > macrotask.
4. **exercicio4.js** (dever de casa — Lista 04) — `for` com `setTimeout` usando `let`. Previsão: **"loop terminou" → 0 → 1 → 2**. Com `let`, cada volta tem seu próprio `i`; com `var`, todos os callbacks mostrariam 3.
5. **exercicio5.js** (dever de casa — Lista 04) — função `async` com `await null` entre logs síncronos. Previsão: **antes → dentro (antes do await) → depois → dentro (depois do await)**, porque o `await` pausa a função e a continuação vira microtask.
