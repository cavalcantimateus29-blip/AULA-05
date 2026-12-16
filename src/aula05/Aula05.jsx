import { useState } from "react"
import { exercicio1 } from "./exercicio1.js"
import { exercicio2 } from "./exercicio2.js"
import { exercicio3 } from "./exercicio3.js"
import { exercicio4 } from "./exercicio4.js"
import { exercicio5 } from "./exercicio5.js"

// Cada exercício mostra a previsão escrita antes de rodar
// e, ao clicar, a ordem real de saída — na tela e no console.
const exercicios = [
  {
    titulo: "Exercício 1 — A, B, C com setTimeout de 0 ms",
    previsao: "A → C → B",
    rodar: exercicio1,
  },
  {
    titulo: "Exercício 2 — Dois setTimeout, tempos diferentes",
    previsao: "início → fim → rápido (0 ms) → lento (200 ms)",
    rodar: exercicio2,
  },
  {
    titulo: "Exercício 3 — Síncrono, Promise e setTimeout",
    previsao: "1 → 4 → 2 → 3 → 5 (síncrono > microtask > macrotask)",
    rodar: exercicio3,
  },
  {
    titulo: "Exercício 4 — for com setTimeout e let",
    previsao: "loop terminou → callback da volta 0 → 1 → 2",
    rodar: exercicio4,
  },
  {
    titulo: "Exercício 5 — async com await null",
    previsao: "antes → dentro (antes do await) → depois → dentro (depois do await)",
    rodar: exercicio5,
  },
]

function CartaoExercicio({ titulo, previsao, rodar }) {
  const [saida, setSaida] = useState([])

  function executar() {
    setSaida([])
    rodar((linha) => {
      console.log(linha)
      setSaida((anteriores) => [...anteriores, linha])
    })
  }

  return (
    <div className="exercicio">
      <h3>{titulo}</h3>
      <p className="previsao">Ordem prevista: {previsao}</p>
      <button type="button" onClick={executar}>
        Rodar e conferir
      </button>
      {saida.length > 0 && (
        <ol className="saida">
          {saida.map((linha, indice) => (
            <li key={indice}>{linha}</li>
          ))}
        </ol>
      )}
    </div>
  )
}

export default function Aula05() {
  return (
    <section id="aula05">
      <h2>Event Loop: Call Stack, Callback Queue e Microtasks vs. Macrotasks</h2>
      {exercicios.map((exercicio) => (
        <CartaoExercicio key={exercicio.titulo} {...exercicio} />
      ))}
    </section>
  )
}
