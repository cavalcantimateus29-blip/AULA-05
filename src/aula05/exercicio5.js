// Exercício 5 — previsão: antes, dentro (antes do await),
// depois, dentro (depois do await).
//
// Por que o código síncrono depois da chamada roda antes do
// que vem depois do await: chamar a função async executa o
// começo dela na hora, mas o await pausa a função e devolve
// o controle para quem chamou. A continuação vira microtask
// e só roda quando a pilha esvazia — por isso o "depois"
// (síncrono) passa na frente.
async function tarefa(registrar) {
  registrar("dentro, antes do await")
  await null
  registrar("dentro, depois do await")
}

export function exercicio5(registrar) {
  registrar("antes")
  tarefa(registrar)
  registrar("depois")
}
