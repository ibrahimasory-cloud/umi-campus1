import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  CircleHelp,
  Globe,
  GraduationCap,
  Info,
  Landmark,
  MapPin,
  BookOpen,
  X,
} from "lucide-react";
import { useLanguage } from "./language.jsx";
import campus from "./campus.webp";

const spaces = {
  student: GraduationCap,
  teacher: BookOpen,
  admin: Landmark,
};

function Header({ onHelp }) {
  const { language, setLanguage, text } = useLanguage();
  return (
    <header>
      <div className="container topbar">
        <div className="brand">
          <img src="/umi.svg" width="58" height="58" alt="UMI" />
          <span>
            Mercure <span>Campus</span>
          </span>
        </div>
        <div className="tools">
          <button
            className="help"
            onClick={onHelp}
            aria-label={text.help}
            aria-haspopup="dialog"
          >
            <CircleHelp size={20} aria-hidden="true" />
            <span>{text.help}</span>
          </button>
          <label className="language">
            <Globe size={18} aria-hidden="true" />
            <select
              aria-label={text.language}
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
            >
              <option lang="fr" value="fr">
                Français
              </option>
              <option lang="en" value="en">
                English
              </option>
            </select>
            <ChevronDown size={16} aria-hidden="true" />
          </label>
        </div>
      </div>
    </header>
  );
}

function Welcome() {
  const { text } = useLanguage();
  return (
    <div className="hero">
      <img className="campus" src={campus} fetchPriority="high" alt="" />
      <div className="container hero-content">
        <p className="institution" lang="fr">
          Université Mercure International
        </p>
        <h1>
          {text.welcome} <br />
          <span>
            Mercure{" "}
            <span className="accent">
              Campus
              <svg
                viewBox="0 0 260 15"
                aria-hidden="true"
                preserveAspectRatio="none"
              >
                <path
                  fill="currentColor"
                  d="M2 12 Q112 -10 257 11 Q262 13 253 14 Q131 3 8 15 Q-3 15 2 12Z"
                />
              </svg>
            </span>
          </span>
        </h1>
        <p className="intro">{text.intro}</p>
      </div>
    </div>
  );
}

function Details({ section, onClose }) {
  const { text } = useLanguage();
  const dialog = useRef(null);
  const isHelp = section === "help";
  const Icon = isHelp ? CircleHelp : spaces[section];
  const title = isHelp ? text.help : text[section].title;

  useEffect(() => {
    dialog.current.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      className={section}
      aria-labelledby="panel-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialog.current) dialog.current.close();
      }}
    >
      <div className="panel">
        <div className="panel-heading">
          <span className="symbol">
            <Icon aria-hidden="true" />
          </span>
          <h2 id="panel-title">{title}</h2>
          <button
            className="close"
            aria-label={text.close}
            onClick={() => dialog.current.close()}
          >
            <X aria-hidden="true" />
          </button>
        </div>
        {isHelp ? (
          text.questions.map(([question, answer]) => (
            <details key={question}>
              <summary>
                {question}
                <ChevronDown size={18} aria-hidden="true" />
              </summary>
              <p>{answer}</p>
            </details>
          ))
        ) : (
          <>
            <ul>
              {text[section].services.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
            <p className="notice">
              <Info size={18} aria-hidden="true" />
              {text.availability}
            </p>
          </>
        )}
      </div>
    </dialog>
  );
}

export default function App() {
  const { text } = useLanguage();
  const [section, setSection] = useState(null);

  return (
    <>
      <Header onHelp={() => setSection("help")} />
      <main>
        <Welcome />
        <section className="container spaces" aria-label={text.spaces}>
          {Object.entries(spaces).map(([key, Icon]) => (
            <button
              key={key}
              className={`card ${key}`}
              aria-haspopup="dialog"
              aria-labelledby={`${key}-name ${key}-action`}
              aria-describedby={`${key}-description`}
              onClick={() => setSection(key)}
            >
              <span className="symbol">
                <Icon size={30} aria-hidden="true" />
              </span>
              <span className="title" id={`${key}-name`}>
                {text[key].title}
              </span>
              <span className="description" id={`${key}-description`}>
                {text[key].description}
              </span>
              <span className="action" id={`${key}-action`}>
                {text.discover}
                <ArrowRight size={18} aria-hidden="true" />
              </span>
            </button>
          ))}
        </section>
      </main>
      <footer className="container">
        <span>
          © {new Date().getFullYear()}{" "}
          <span lang="fr">Université Mercure International</span>
        </span>
        <span>
          <MapPin size={16} aria-hidden="true" />
          {text.cities}
        </span>
      </footer>
      {section && (
        <Details section={section} onClose={() => setSection(null)} />
      )}
    </>
  );
}
