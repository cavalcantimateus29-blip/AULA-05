// Exercício 2 — previsão: início, fim, rápido (0 ms), lento (200 ms).
// Os logs síncronos rodam primeiro. Depois, entre os dois
// setTimeout, o de menor tempo vence, mesmo tendo sido
// agendado depois.
export function exercicio2(registrar) {
  registrar("início")
  setTimeout(() => registrar("lento (200 ms)"), 200)
  setTimeout(() => registrar("rápido (0 ms)"), 0)
  registrar("fim")
}
