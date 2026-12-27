import { useEffect, useRef, useState, type CSSProperties } from "react";
import "./App.css";
import Links from "./components/Links.tsx";
import Perfil from "./components/Perfil.tsx";
import { useLamp } from "./useLamp.ts";

const enlaces = [
  { name: "GitHub", url: "https://github.com/RuisuTech" },
  { name: "YouTube", url: "https://www.youtube.com/@RuisuTech" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/ruisutech/" },
  { name: "X", url: "https://x.com/RuisuTech" },
  { name: "Instagram", url: "https://www.instagram.com/RuisuTech" },
];

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

async function copyToClipboard(text: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const el = document.createElement("textarea");
  el.value = text;
  el.setAttribute("readonly", "");
  el.style.position = "fixed";
  el.style.opacity = "0";
  document.body.appendChild(el);
  el.select();
  document.execCommand("copy");
  document.body.removeChild(el);
}

function App() {
  useLamp();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => window.clearTimeout(timerRef.current);
  }, []);

  const handleCopy = async () => {
    try {
      await copyToClipboard(window.location.href);
      setCopied(true);
      window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="relative h-dvh overflow-hidden">
      <div className="room" aria-hidden="true">
        <div className="room__glow-top" />
        <div className="room__glow-low" />
        <div className="room__beam" />
        <div className="room__vignette" />
        <div className="room__grain" />
      </div>
      <div className="lamp" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex h-dvh w-full max-w-xl flex-col px-5 sm:px-8">
        <main id="inicio" className="flex min-h-0 flex-1 flex-col justify-center py-2 sm:py-4">
          <article
            className="glass reveal w-full p-4 sm:p-7"
            style={delay(140)}
            aria-label="Perfil y enlaces de Jose Luis Guzman"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="eyebrow flex items-center gap-2 text-sky">
                <span className="pulse-dot" aria-hidden="true" />
                Perfil en línea
              </span>
              <button
                type="button"
                onClick={handleCopy}
                title="Copiar enlace de esta página"
                className="more-shuffle"
              >
                <span className="more-shuffle-star" aria-hidden="true">
                  ✦
                </span>
                <span aria-live="polite">
                  {copied ? "Enlace copiado" : "Copiar enlace"}
                </span>
              </button>
            </div>

            <div className="mt-3 sm:mt-5">
              <Perfil
                img="./Gato.jpg"
                name="Jose Luis Guzman"
                ciudad="Lima, Perú"
                descripcion="Programador Autodidacta :D"
              />
            </div>

            <div className="section-head mb-0 mt-4 sm:mt-6">
              <span className="section-num">01</span>
              <span className="section-label">Enlaces</span>
              <span className="section-rule" aria-hidden="true" />
              <span className="more-count">
                {String(enlaces.length).padStart(2, "0")}
              </span>
            </div>

            <nav
              className="link-list mt-2 sm:mt-3"
              aria-label="Enlaces de Jose Luis Guzman"
            >
              {enlaces.map((enlace, i) => (
                <Links
                  key={enlace.name}
                  index={i + 1}
                  name={enlace.name}
                  url={enlace.url}
                />
              ))}
            </nav>
          </article>
        </main>

        <footer className="pb-3 pt-2 text-center sm:pb-8 sm:pt-4">
          <div className="footer-ornament reveal" aria-hidden="true">
            ✦
          </div>
          <div className="footer-meta reveal" style={delay(260)}>
            <span>
              <a
                className="transition-colors duration-500 hover:text-azure"
                href="https://ruisu.tech"
                target="_blank"
                rel="noopener noreferrer"
              >
                RuisuTech
              </a>
            </span>
            <span className="text-azure opacity-60" aria-hidden="true">
              ✦
            </span>
            <span>2026</span>
          </div>
          <p className="reveal mt-2 sm:mt-4" style={delay(320)}>
            <a
              className="player-link"
              href="https://portfolio.ruisu.tech"
              target="_blank"
              rel="noopener noreferrer"
            >
              ← portfolio.ruisu.tech
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
