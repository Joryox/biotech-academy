import { useState } from "react"
import Home from "./pages/Home"
import Module from "./pages/Module"

export default function App() {
  const [page, setPage] = useState("home")
  const [lang, setLang] = useState("es")

  if (page === "module") {
    return <Module lang={lang} onBack={() => setPage("home")} />
  }

  return <Home lang={lang} setLang={setLang} onGoToModule={() => setPage("module")} />
}