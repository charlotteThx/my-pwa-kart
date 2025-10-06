import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./index.css"; // único CSS

type View = "home" | "about";

export default function App() {
  const [view, setView] = useState<View>("home");
  const [count, setCount] = useState(0);

  return (
    <div className="app">
      <header className="app-header">
        <div className="brand">
          <img src={viteLogo} className="logo" alt="Vite logo" width={32} height={32} />
          <h1 className="app-title">Mi PWA</h1>
        </div>
        <nav className="app-nav" aria-label="Navegación principal">
          <button
            onClick={() => setView("home")}
            aria-pressed={view === "home"}
            className={view === "home" ? "active" : ""}
          >
            Inicio
          </button>
          <button
            onClick={() => setView("about")}
            aria-pressed={view === "about"}
            className={view === "about" ? "active" : ""}
          >
            Acerca
          </button>
          <a href="https://react.dev" target="_blank" rel="noreferrer">
            Docs React
          </a>
        </nav>
      </header>

      <main id="content" className="app-main" role="main">
        <div className="container">
          {view === "home" && (
            <section aria-labelledby="home-title" className="hero">
              <h2 id="home-title">Inicio</h2>
              <p>Esta PWA usa App Shell + Service Worker para cargar rápido y funcionar sin conexión.</p>

              <div className="logos" aria-label="Tecnologías">
                <a href="https://vite.dev" target="_blank" rel="noreferrer" aria-label="Sitio de Vite">
                  <img src={viteLogo} className="logo" alt="Vite logo" />
                </a>
                <a href="https://react.dev" target="_blank" rel="noreferrer" aria-label="Sitio de React">
                  <img src={reactLogo} className="logo react" alt="React logo" />
                </a>
              </div>

              <div className="card">
                <button className="btn-primary" onClick={() => setCount((c) => c + 1)} aria-label="Incrementar contador">
                  count is {count}
                </button>
                <p style={{ marginTop: ".6rem" }}>
                  Edita <code>src/App.tsx</code> y guarda para probar HMR.
                </p>
              </div>
            </section>
          )}

          {view === "about" && (
            <section aria-labelledby="about-title" className="card">
              <h2 id="about-title">Acerca</h2>
              <p>
                El App Shell (header/nav/main/footer) se precachea con el Service Worker.
                El contenido se puede cargar con <code>fetch</code> y cachearse en runtime.
              </p>
            </section>
          )}
        </div>
      </main>

      <footer className="app-footer">
        <div className="container">
          <small>© 2025 Mi PWA — listo para funcionar offline</small>
        </div>
      </footer>
    </div>
  );
}
