import { useState } from "react"
import Editor from "@monaco-editor/react"

const section = {
  id: "3.3",
  title: { es: "Enlace químico", en: "Chemical bonding" },
  video: {
    youtubeId: "AInCqm5nCzw",
    title: { es: "Enlace Químico — Explicación visual", en: "Chemical bonding — Visual explanation" },
    duration: "12 min"
  },
  resources: [
    { label: "Wikipedia", url: "https://es.wikipedia.org/wiki/Enlace_qu%C3%ADmico", desc: { es: "Definición completa con ejemplos", en: "Full definition with examples" }, bg: "#E6F1FB", color: "#185FA5" },
    { label: "Khan Academy", url: "https://es.khanacademy.org/science/chemistry/chemical-bonds", desc: { es: "Ejercicios interactivos gratuitos", en: "Free interactive exercises" }, bg: "#EAF3DE", color: "#3B6D11" },
    { label: "LibreTexts Chemistry", url: "https://chem.libretexts.org", desc: { es: "Libro universitario gratuito", en: "Free university textbook" }, bg: "#FAEEDA", color: "#854F0B" },
    { label: "PTable.com", url: "https://ptable.com", desc: { es: "Tabla periódica interactiva", en: "Interactive periodic table" }, bg: "#EEEDFE", color: "#534AB7" }
  ],
  concepts: [
    { term: { es: "Enlace iónico", en: "Ionic bond" }, def: { es: "Transferencia de electrones entre un metal y un no-metal. Ejemplo: NaCl (sal de mesa)", en: "Electron transfer between a metal and non-metal. Example: NaCl (table salt)" } },
    { term: { es: "Enlace covalente", en: "Covalent bond" }, def: { es: "Dos átomos comparten electrones. Ejemplo: H₂O, CO₂, glucosa", en: "Two atoms share electrons. Example: H₂O, CO₂, glucose" } },
    { term: { es: "Electronegatividad", en: "Electronegativity" }, def: { es: "Qué tan fuerte atrae un átomo los electrones hacia sí. Flúor es el más electronegativo.", en: "How strongly an atom attracts electrons. Fluorine is the most electronegative." } },
    { term: { es: "Enlace metálico", en: "Metallic bond" }, def: { es: "Electrones libres compartidos entre muchos átomos metálicos. Por eso los metales conducen electricidad.", en: "Free electrons shared among many metal atoms. That's why metals conduct electricity." } },
    { term: { es: "Regla del octeto", en: "Octet rule" }, def: { es: "Los átomos tienden a tener 8 electrones en su capa exterior para ser estables.", en: "Atoms tend to have 8 electrons in their outer shell to be stable." } },
    { term: { es: "Molécula polar", en: "Polar molecule" }, def: { es: "Distribución asimétrica de carga eléctrica. El agua (H₂O) es polar — por eso disuelve la sal.", en: "Asymmetric distribution of electric charge. Water (H₂O) is polar — that's why it dissolves salt." } }
  ],
  starterCode: `# Módulo 03 · Enlace Químico / Chemical Bonding
# Calculamos el tipo de enlace según la diferencia de electronegatividad
# We calculate bond type based on electronegativity difference

def tipo_de_enlace(elemento_a, elemento_b):
    # Valores de electronegatividad (escala de Pauling)
    electroneg = {
        "H":  2.20,
        "O":  3.44,
        "Na": 0.93,
        "Cl": 3.16,
        "N":  3.04,
        "F":  3.98
    }
    
    diff = abs(electroneg[elemento_a] - electroneg[elemento_b])
    
    if diff > 1.7:
        return "Iónico (Ionic)"
    elif diff > 0.4:
        return "Covalente polar (Polar covalent)"
    else:
        return "Covalente no polar (Nonpolar covalent)"

# Probamos con diferentes moléculas
print("NaCl →", tipo_de_enlace("Na", "Cl"))
print("H₂O  →", tipo_de_enlace("H", "O"))
print("HF   →", tipo_de_enlace("H", "F"))
`,
  exercise: {
    es: 'Tu turno: agrega el elemento "C" (carbono) con electronegatividad 2.55 al diccionario y predice el tipo de enlace en CO₂. ¿Es iónico o covalente?',
    en: 'Your turn: add element "C" (carbon) with electronegativity 2.55 to the dictionary and predict the bond type in CO₂. Is it ionic or covalent?'
  },
  hint: {
    es: 'Pista: agrega "C": 2.55 al diccionario electroneg y llama tipo_de_enlace("C", "O")',
    en: 'Hint: add "C": 2.55 to the electroneg dictionary and call tipo_de_enlace("C", "O")'
  }
}

const TABS = [
  { id: "video", label: { es: "Video", en: "Video" } },
  { id: "definiciones", label: { es: "Definiciones", en: "Definitions" } },
  { id: "codigo", label: { es: "Código", en: "Code" } },
  { id: "ejercicio", label: { es: "Ejercicio", en: "Exercise" } }
]

const sidebar = [
  { id: "3.1", label: { es: "Materia y átomos", en: "Matter & atoms" }, status: "done" },
  { id: "3.2", label: { es: "Tabla periódica", en: "Periodic table" }, status: "done" },
  { id: "3.3", label: { es: "Enlace químico", en: "Chemical bonding" }, status: "active" },
  { id: "3.4", label: { es: "Reacciones", en: "Reactions" }, status: "locked" },
  { id: "3.5", label: { es: "Estequiometría", en: "Stoichiometry" }, status: "locked" },
  { id: "3.6", label: { es: "Python + química", en: "Python + chemistry" }, status: "locked" },
  { id: "3.7", label: { es: "Quiz final", en: "Final quiz" }, status: "locked" }
]

export default function Module({ lang = "es", onBack }) {
  const [tab, setTab] = useState("video")
  const [code, setCode] = useState(section.starterCode)
  const [output, setOutput] = useState("")
  const [running, setRunning] = useState(false)
  const [showHint, setShowHint] = useState(false)

  const t = (obj) => obj?.[lang] ?? obj?.es ?? ""

  async function runCode() {
    setRunning(true)
    setOutput("⏳ Ejecutando...")
    try {
      if (!window.pyodide) {
        setOutput("⏳ Cargando Python en el navegador (solo la primera vez, ~5 seg)...")
        window.pyodide = await window.loadPyodide()
      }
      await window.pyodide.runPythonAsync(`
import sys
from io import StringIO
sys.stdout = StringIO()
      `)
      await window.pyodide.runPythonAsync(code)
      const result = await window.pyodide.runPythonAsync("sys.stdout.getvalue()")
      setOutput(result || "✓ Ejecutado sin output")
    } catch (err) {
      setOutput("❌ Error: " + err.message)
    }
    setRunning(false)
  }

  return (
    <div style={{ minHeight: "100vh", background: "#f4f3ff" }}>

      {/* NAVBAR */}
      <nav style={{
        background: "#fff", borderBottom: "1px solid #e8e7ff",
        padding: "0 24px", height: 52,
        display: "flex", alignItems: "center", gap: 12
      }}>
        <button onClick={onBack} style={{
          display: "flex", alignItems: "center", gap: 6,
          fontSize: 13, color: "#888", cursor: "pointer",
          border: "1px solid #e8e7ff", padding: "4px 12px",
          borderRadius: 8, background: "#f8f7ff"
        }}>
          ← {lang === "es" ? "Inicio" : "Home"}
        </button>
        <span style={{ fontSize: 14, fontWeight: 600, color: "#1a1a2e" }}>
          Módulo 03 · General Chemistry
        </span>
        <span style={{
          marginLeft: "auto", fontSize: 11, padding: "3px 12px",
          background: "#EEEDFE", border: "1px solid #AFA9EC",
          borderRadius: 20, color: "#534AB7", fontWeight: 600
        }}>
          {lang === "es" ? "En curso · 40%" : "In progress · 40%"}
        </span>
      </nav>

      <div style={{ display: "grid", gridTemplateColumns: "220px 1fr", minHeight: "calc(100vh - 52px)" }}>

        {/* SIDEBAR */}
        <aside style={{
          background: "#fff", borderRight: "1px solid #e8e7ff",
          padding: "20px 12px", display: "flex", flexDirection: "column", gap: 4
        }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: "#888",
            textTransform: "uppercase", letterSpacing: ".06em", marginBottom: 10 }}>
            {lang === "es" ? "Contenido" : "Content"}
          </div>

          {sidebar.map(s => (
            <div key={s.id} style={{
              padding: "8px 10px", borderRadius: 8, fontSize: 12, cursor: "pointer",
              display: "flex", alignItems: "center", gap: 8,
              background: s.status === "active" ? "#EEEDFE" : "transparent",
              border: s.status === "active" ? "1px solid #AFA9EC" : "1px solid transparent",
              color: s.status === "active" ? "#3C3489"
                   : s.status === "done" ? "#555" : "#bbb",
              fontWeight: s.status === "active" ? 600 : 400
            }}>
              <div style={{
                width: 7, height: 7, borderRadius: "50%", flexShrink: 0,
                background: s.status === "done" ? "#534AB7"
                          : s.status === "active" ? "#534AB7" : "#ddd"
              }}/>
              {s.id} · {t(s.label)}
              {s.status === "done" && <span style={{ marginLeft: "auto", fontSize: 10 }}>✓</span>}
            </div>
          ))}

          {/* Progreso mini */}
          <div style={{ marginTop: "auto", paddingTop: 16 }}>
            <div style={{ background: "#f0efff", borderRadius: 20, height: 5, marginBottom: 4, overflow: "hidden" }}>
              <div style={{ height: "100%", background: "#534AB7", borderRadius: 20, width: "40%" }}/>
            </div>
            <div style={{ fontSize: 11, color: "#aaa", textAlign: "right" }}>40%</div>
            <button style={{
              width: "100%", marginTop: 10, padding: "9px 0",
              background: "#534AB7", color: "#fff", border: "none",
              borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer"
            }}>
              {lang === "es" ? "Siguiente sección →" : "Next section →"}
            </button>
          </div>
        </aside>

        {/* CONTENIDO PRINCIPAL */}
        <main style={{ padding: 24, display: "flex", flexDirection: "column", gap: 16 }}>

          {/* Título */}
          <div>
            <div style={{ fontSize: 11, fontWeight: 600, color: "#534AB7",
              textTransform: "uppercase", letterSpacing: ".08em", marginBottom: 6 }}>
              3.3 · Chemical bonding · Enlace químico
            </div>
            <div style={{ fontSize: 22, fontWeight: 700, color: "#1a1a2e" }}>
              {t(section.title)}
            </div>
            <div style={{ fontSize: 13, color: "#888", marginTop: 4 }}>
              {lang === "es"
                ? "¿Por qué los átomos se unen? Aprende los 3 tipos de enlace."
                : "Why do atoms bond? Learn the 3 types of chemical bonds."}
            </div>
          </div>

          {/* TABS */}
          <div style={{ display: "flex", gap: 0, borderBottom: "1px solid #e8e7ff" }}>
            {TABS.map(tb => (
              <button key={tb.id} onClick={() => setTab(tb.id)} style={{
                padding: "8px 18px", fontSize: 13, cursor: "pointer",
                border: "none", background: "transparent",
                borderBottom: tab === tb.id ? "2px solid #534AB7" : "2px solid transparent",
                color: tab === tb.id ? "#534AB7" : "#888",
                fontWeight: tab === tb.id ? 600 : 400,
                marginBottom: -1
              }}>
                {t(tb.label)}
              </button>
            ))}
          </div>

          {/* ── TAB: VIDEO ── */}
          {tab === "video" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ borderRadius: 12, overflow: "hidden", border: "1px solid #e8e7ff" }}>
                <iframe
                  width="100%"
                  height="380"
                  src={`https://www.youtube.com/embed/${section.video.youtubeId}`}
                  title={t(section.video.title)}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div style={{ fontSize: 13, color: "#888" }}>
                {t(section.video.title)} · {section.video.duration}
              </div>

              <div style={{ fontSize: 12, fontWeight: 600, color: "#555",
                textTransform: "uppercase", letterSpacing: ".06em", marginTop: 4 }}>
                {lang === "es" ? "Recursos adicionales" : "Additional resources"}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {section.resources.map((r, i) => (
                  <a key={i} href={r.url} target="_blank" rel="noreferrer" style={{
                    background: r.bg, borderRadius: 10, padding: "12px 14px",
                    textDecoration: "none", display: "flex", flexDirection: "column", gap: 3,
                    border: `1px solid ${r.color}22`
                  }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: r.color }}>{r.label}</div>
                    <div style={{ fontSize: 12, color: r.color + "cc" }}>{t(r.desc)}</div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* ── TAB: DEFINICIONES ── */}
          {tab === "definiciones" && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {section.concepts.map((c, i) => (
                <div key={i} style={{
                  background: "#fff", border: "1px solid #e8e7ff",
                  borderRadius: 12, padding: 16
                }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#534AB7", marginBottom: 8 }}>
                    {t(c.term)}
                  </div>
                  <div style={{ fontSize: 13, color: "#444", lineHeight: 1.6 }}>
                    {t(c.def)}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ── TAB: CÓDIGO ── */}
          {tab === "codigo" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ fontSize: 13, color: "#555" }}>
                {lang === "es"
                  ? "Edita el código y presiona Run para ejecutarlo en tu navegador."
                  : "Edit the code and press Run to execute it in your browser."}
              </div>

              {/* Editor */}
              <div style={{ border: "1px solid #e8e7ff", borderRadius: 12, overflow: "hidden" }}>

                {/* Barra superior del editor */}
                <div style={{
                  background: "#1e1e1e", padding: "8px 16px",
                  display: "flex", alignItems: "center", justifyContent: "space-between"
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#ff5f57" }}/>
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#febc2e" }}/>
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#28c840" }}/>
                    <span style={{ color: "#858585", fontSize: 12, marginLeft: 8, fontFamily: "monospace" }}>
                      enlace_quimico.py
                    </span>
                  </div>
                  <button onClick={runCode} disabled={running} style={{
                    background: running ? "#555" : "#4caf50",
                    color: "#fff", border: "none", borderRadius: 6,
                    padding: "5px 16px", fontSize: 12, fontWeight: 600,
                    cursor: running ? "not-allowed" : "pointer"
                  }}>
                    {running ? "⏳ Ejecutando..." : "▶ Run"}
                  </button>
                </div>

                {/* Monaco Editor */}
                <Editor
                  height="320px"
                  defaultLanguage="python"
                  value={code}
                  onChange={(val) => setCode(val)}
                  theme="vs-dark"
                  options={{
                    fontSize: 14,
                    fontFamily: "'Fira Code', 'Cascadia Code', monospace",
                    minimap: { enabled: false },
                    scrollBeyondLastLine: false,
                    lineNumbers: "on",
                    renderLineHighlight: "line",
                    automaticLayout: true,
                    padding: { top: 12 }
                  }}
                />

                {/* Output */}
                <div style={{
                  background: "#111", padding: "10px 16px",
                  borderTop: "1px solid #333", minHeight: 44,
                  display: "flex", alignItems: "center", gap: 8
                }}>
                  <div style={{ width: 7, height: 7, borderRadius: "50%",
                    background: output.startsWith("❌") ? "#ff5f57" : "#28c840" }}/>
                  <pre style={{
                    fontSize: 12, fontFamily: "monospace",
                    color: output.startsWith("❌") ? "#ff6b6b" : "#4ec9b0",
                    margin: 0, whiteSpace: "pre-wrap"
                  }}>
                    {output || (lang === "es" ? "El output aparecerá aquí →  presiona Run" : "Output will appear here → press Run")}
                  </pre>
                </div>
              </div>
            </div>
          )}

          {/* ── TAB: EJERCICIO ── */}
          {tab === "ejercicio" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{
                background: "#fff", border: "1px solid #e8e7ff",
                borderRadius: 12, padding: 20
              }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: "#534AB7",
                  textTransform: "uppercase", letterSpacing: ".08em", marginBottom: 10 }}>
                  {lang === "es" ? "Tu reto · Your challenge" : "Your challenge · Tu reto"}
                </div>
                <div style={{ fontSize: 15, color: "#1a1a2e", lineHeight: 1.7, marginBottom: 16 }}>
                  {t(section.exercise)}
                </div>
                <button onClick={() => setShowHint(!showHint)} style={{
                  fontSize: 12, color: "#534AB7", background: "#EEEDFE",
                  border: "1px solid #AFA9EC", borderRadius: 8,
                  padding: "6px 14px", cursor: "pointer"
                }}>
                  {showHint
                    ? (lang === "es" ? "Ocultar pista" : "Hide hint")
                    : (lang === "es" ? "Ver pista 💡" : "Show hint 💡")}
                </button>
                {showHint && (
                  <div style={{
                    marginTop: 12, background: "#FAEEDA", border: "1px solid #EF9F27",
                    borderRadius: 8, padding: "10px 14px",
                    fontSize: 13, color: "#633806", lineHeight: 1.6
                  }}>
                    {t(section.hint)}
                  </div>
                )}
              </div>

              {/* Editor en el ejercicio también */}
              <div style={{ border: "1px solid #e8e7ff", borderRadius: 12, overflow: "hidden" }}>
                <div style={{
                  background: "#1e1e1e", padding: "8px 16px",
                  display: "flex", alignItems: "center", justifyContent: "space-between"
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#ff5f57" }}/>
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#febc2e" }}/>
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#28c840" }}/>
                    <span style={{ color: "#858585", fontSize: 12, marginLeft: 8, fontFamily: "monospace" }}>
                      mi_ejercicio.py
                    </span>
                  </div>
                  <button onClick={runCode} disabled={running} style={{
                    background: running ? "#555" : "#4caf50",
                    color: "#fff", border: "none", borderRadius: 6,
                    padding: "5px 16px", fontSize: 12, fontWeight: 600,
                    cursor: running ? "not-allowed" : "pointer"
                  }}>
                    {running ? "⏳..." : "▶ Run"}
                  </button>
                </div>
                <Editor
                  height="260px"
                  defaultLanguage="python"
                  value={code}
                  onChange={(val) => setCode(val)}
                  theme="vs-dark"
                  options={{
                    fontSize: 14,
                    minimap: { enabled: false },
                    scrollBeyondLastLine: false,
                    lineNumbers: "on",
                    automaticLayout: true,
                    padding: { top: 12 }
                  }}
                />
                <div style={{
                  background: "#111", padding: "10px 16px",
                  borderTop: "1px solid #333", minHeight: 44,
                  display: "flex", alignItems: "center", gap: 8
                }}>
                  <div style={{ width: 7, height: 7, borderRadius: "50%",
                    background: output.startsWith("❌") ? "#ff5f57" : "#28c840" }}/>
                  <pre style={{
                    fontSize: 12, fontFamily: "monospace",
                    color: output.startsWith("❌") ? "#ff6b6b" : "#4ec9b0",
                    margin: 0, whiteSpace: "pre-wrap"
                  }}>
                    {output || "Escribe tu solución y presiona Run →"}
                  </pre>
                </div>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  )
}