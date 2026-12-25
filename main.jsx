import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { ArrowDown, ArrowUp, Check, Copy, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import {
  SiDjango,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiNodedotjs,
  SiNumpy,
  SiPandas,
  SiPython,
  SiReact,
  SiScikitlearn,
  SiTailwindcss,
  SiTensorflow,
  SiTypescript,
} from "react-icons/si";
import Header from "./Header.jsx";
import Projects from "./Projects.jsx";
import { Plot } from "./artwork.jsx";
import { email, github, linkedin, skills } from "./content.js";
import portrait from "./me.jpeg";
import "@fontsource-variable/dm-sans";
import "./style.css";

function Profiles() {
  return (
    <div className="profiles flex items-center">
      <a className="text-link" href={github}>
        <FaGithub size={20} aria-hidden="true" /> GitHub
      </a>
      <a className="text-link" href={linkedin}>
        <FaLinkedin size={19} aria-hidden="true" /> LinkedIn
      </a>
    </div>
  );
}

function Intro() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="wrap intro grid items-center">
        <div className="intro-copy">
          <p className="availability">Disponível para projetos</p>
          <h1 id="hero-title">
            Victor Miguel<span>.</span>
          </h1>
          <p className="role">Desenvolvedor Python &amp; IA</p>
          <p className="summary">
            Desenvolvo APIs, automações e sistemas de backend em Python. Uso
            inteligência artificial para transformar dados em soluções para o
            dia a dia.
          </p>
          <div className="hero-links flex flex-wrap items-center">
            <a className="button primary" href="#projects">
              Ver projetos <ArrowDown size={18} />
            </a>
            <Profiles />
          </div>
        </div>
        <figure className="portrait">
          <Plot />
          <div className="print">
            <img
              src={portrait}
              alt="Retrato de Victor Miguel"
              width="1600"
              height="1600"
              fetchPriority="high"
            />
          </div>
        </figure>
      </div>
    </section>
  );
}

function About() {
  return (
    <section
      className="wrap block-section split"
      id="about"
      aria-labelledby="about-title"
    >
      <h2 id="about-title">Sobre mim</h2>
      <div className="bio">
        <p>
          Curso Desenvolvimento de Sistemas no Campus Maceió do Instituto
          Federal de Alagoas (IFAL). Meu interesse por ciência de dados me levou
          ao Novo Ensino Suplementar (NES) da Universidade Federal de Alagoas
          (UFAL), onde aprofundei meus estudos na área.
        </p>
        <p>
          Nos projetos práticos e acadêmicos de engenharia de software,
          desenvolvi APIs, trabalhei com bancos de dados e escrevi testes
          automatizados. Aplico programação estruturada e matemática em soluções
          de backend e inteligência artificial.
        </p>
        <p>
          No dia a dia, dou atenção à arquitetura limpa, à legibilidade do
          código, à otimização de desempenho e à integração contínua.
        </p>
      </div>
    </section>
  );
}

const icons = {
  Python: SiPython,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  "HTML/CSS": SiHtml5,
  Django: SiDjango,
  React: SiReact,
  "Node.js": SiNodedotjs,
  "Tailwind CSS": SiTailwindcss,
  Pandas: SiPandas,
  NumPy: SiNumpy,
  "Scikit-learn": SiScikitlearn,
  TensorFlow: SiTensorflow,
  Git: SiGit,
  GitHub: SiGithub,
};

function Skills() {
  return (
    <section
      className="wrap block-section split"
      id="skills"
      aria-labelledby="skills-title"
    >
      <h2 id="skills-title">Tecnologias</h2>
      <div className="skill-list">
        {skills.map(({ group, tools }) => (
          <div key={group}>
            <h3>{group}</h3>
            <ul className="flex flex-wrap">
              {tools.map((name) => {
                const Icon = icons[name];
                return (
                  <li className="flex items-center gap-2" key={name}>
                    <Icon size={19} aria-hidden="true" /> {name}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section
      className="wrap block-section split"
      id="experience"
      aria-labelledby="education-title"
    >
      <h2 id="education-title">Formação</h2>
      <div className="education">
        <article>
          <div className="meta">
            <span>IFAL · Campus Maceió</span>
            <span>2025 – Presente</span>
          </div>
          <h3>Desenvolvimento de Sistemas</h3>
          <p>
            Formação com foco em fundamentos da informática, desenvolvimento
            web, APIs, bancos de dados, orientação a objetos e scripts.
          </p>
        </article>
        <article>
          <div className="meta">Universidade Federal de Alagoas · UFAL</div>
          <h3>Novo Ensino Suplementar (NES)</h3>
          <p>Estudos em matemática, ciência de dados e inteligência artificial.</p>
        </article>
      </div>
    </section>
  );
}

function Email() {
  const [message, setMessage] = useState("");
  const timer = useRef();
  const address = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("E-mail copiado");
    } catch {
      const selection = window.getSelection();
      selection.selectAllChildren(address.current);
      setMessage("Selecione e copie o e-mail");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(""), 2400);
  }

  return (
    <div className="email flex items-center">
      <a className="text-link" href={"mailto:" + email}>
        <Mail size={21} /> <span ref={address}>{email}</span>
      </a>
      <button className="icon-button" onClick={copy} aria-label="Copiar e-mail">
        {message === "E-mail copiado" ? (
          <Check size={18} />
        ) : (
          <Copy size={18} />
        )}
      </button>
      <span role="status">{message}</span>
    </div>
  );
}

function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap split">
        <div>
          <h2 id="contact-title">
            Vamos conversar<span>?</span>
          </h2>
          <p>
            Estou disponível para contribuir em projetos complexos de engenharia
            de dados e backend, além de parcerias em automação com Python e IA.
          </p>
        </div>
        <div className="contact-links">
          <Email />
          <Profiles />
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  return (
    <>
      <a className="skip" href="#home">
        Ir para o conteúdo
      </a>
      <Header />
      <main>
        <Intro />
        <Projects />
        <About />
        <Skills />
        <Education />
        <Contact />
      </main>
      <footer>
        <div className="wrap flex flex-wrap items-center justify-between gap-4">
          <p>© 2026 Victor Miguel. Todos os direitos reservados.</p>
          <a className="text-link" href="#home">
            Voltar ao topo <ArrowUp size={16} />
          </a>
        </div>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<Portfolio />);
