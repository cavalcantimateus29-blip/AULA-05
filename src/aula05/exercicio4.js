// Exercício 4 — previsão: "loop terminou" primeiro,
// depois 0, 1, 2 (um por volta do loop).
//
// Por que let (e não var) garante isso: com let, cada volta
// do loop cria uma variável i nova, só daquela volta. Quando
// o callback roda, ele enxerga o i da sua própria volta.
// Com var, existe um i só para o loop inteiro, e no fim ele
// vale 3 — todos os callbacks mostrariam 3.
export function exercicio4(registrar) {
  for (let i = 0; i < 3; i++) {
    setTimeout(() => registrar(`callback da volta ${i}`), 0)
  }
  registrar("loop terminou")
}
