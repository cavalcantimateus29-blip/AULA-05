import { createRoot } from "react-dom/client"
import App from "./App.jsx"
import "./index.css"

// Ponto de entrada: monta o App dentro da div#root do index.html.
createRoot(document.getElementById("root")).render(<App />)
