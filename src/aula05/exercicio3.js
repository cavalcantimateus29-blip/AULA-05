// Exercício 3 — previsão: 1, 4, 2, 3, 5.
// Prioridade: síncrono > microtask > macrotask.
// Os dois .then encadeados são microtasks e rodam antes
// do setTimeout, que é macrotask.
export function exercicio3(registrar) {
  registrar("1 - síncrono")
  setTimeout(() => registrar("5 - macrotask (setTimeout)"), 0)
  Promise.resolve()
    .then(() => registrar("2 - microtask (primeiro .then)"))
    .then(() => registrar("3 - microtask (segundo .then)"))
  registrar("4 - síncrono")
}
