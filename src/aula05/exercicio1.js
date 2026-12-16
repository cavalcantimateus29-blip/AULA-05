// Exercício 1 — previsão antes de rodar: A, C, B.
// O setTimeout de 0 ms não roda na hora: o callback espera
// a pilha esvaziar, então o "C" (síncrono) passa na frente.
export function exercicio1(registrar) {
  registrar("A")
  setTimeout(() => registrar("B"), 0)
  registrar("C")
}
