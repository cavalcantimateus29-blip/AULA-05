import Aula05 from "./aula05/Aula05.jsx"

// App só monta a tela da Aula 05 de PTAC2.
export default function App() {
  return (
    <div className="pagina">
      <header className="topo">
        <h1>PTAC2 — Aula 05</h1>
        <p>Event Loop: Call Stack, Callback Queue e Microtasks vs. Macrotasks</p>
      </header>
      <main>
        <Aula05 />
      </main>
      <footer className="rodape">
        <p>PTAC2 — Programação e Tecnologias para Aplicações Cliente 2</p>
      </footer>
    </div>
  )
}
