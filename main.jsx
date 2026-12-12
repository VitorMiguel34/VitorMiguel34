import React from "react";
import { createRoot } from "react-dom/client";
import portrait from "./me.jpeg";
import AOS from "aos";
import "aos/dist/aos.css";
import "./style.css";

import "@fontsource-variable/manrope";
import {
  ArrowUpRight,
  ArrowDown,
  CodeXml,
  Mail,
  Menu,
  X,
  Terminal,
  Database,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import { SiPython } from "react-icons/si";

const wrap = "wrap";
const button = "btn";
const eyebrow = "eyebrow";
const actions = "flex flex-wrap items-center gap-3";
const section = "border-t border-white/10 py-16 sm:py-24";
const card = "rounded-2xl border border-white/10 bg-white/[0.025] p-6";
const tags =
  "mt-5 flex flex-wrap gap-2 [&>li]:rounded-md [&>li]:bg-blue-400/10 [&>li]:px-3 [&>li]:py-1 [&>li]:text-sm [&>li]:text-blue-200";
const links = {
  home: "Início",
  about: "Sobre",
  skills: "Tecnologias",
  experience: "Trajetória",
  projects: "Projetos",
};

function Header() {
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState("home");
  React.useEffect(() => {
    const nodes = [...Object.keys(links), "contact"].map((id) =>
      document.getElementById(id),
    );
    function update() {
      setActive(
        nodes.filter((node) => node.getBoundingClientRect().top <= 120).at(-1)
          ?.id || "home",
      );
    }
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <div
        className="wrap bar"
        onClick={(e) => {
          if (e.target.closest("a")) setOpen(false);
        }}
      >
        <a className="brand" href="#home">
          <CodeXml size={33} />
          Victor<span>.dev</span>
        </a>
        <nav
          id="navigation"
          className={open ? "expanded" : ""}
          aria-label="Navegação principal"
        >
          {Object.entries(links).map(([id, label]) => (
            <a
              key={id}
              aria-current={active === id ? "location" : undefined}
              href={"#" + id}
            >
              {label}
            </a>
          ))}
        </nav>
        <a className="btn contact" href="#contact">
          Contato <ArrowUpRight size={17} />
        </a>
        <button
          aria-expanded={open}
          aria-controls="navigation"
          aria-label="Menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

function RevealCard({ delay = 0, children }) {
  return (
    <div data-aos="fade-up" data-aos-delay={delay} className="min-w-0">
      <article className={card + " h-full"}>{children}</article>
    </div>
  );
}

function Portfolio() {
  React.useEffect(() => {
    AOS.init({
      once: true,
      offset: 24,
      duration: 550,
      easing: "ease-out-cubic",
    });
    document.fonts.ready.then(() => AOS.refresh());
  }, []);

  return (
    <div>
      <a className="sr-only focus:not-sr-only" href="#home">
        Ir para o conteúdo
      </a>
      <Header />
      <main id="home" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <div className="wrap intro">
            <div>
              <h1 id="hero-title" data-aos="fade-up">
                Victor Miguel<span>.</span>
              </h1>
              <p className="role" data-aos="fade-up" data-aos-delay="100">
                Desenvolvedor Python &amp; IA
              </p>
              <p className="summary" data-aos="fade-up" data-aos-delay="150">
                Desenvolvo APIs, automações e sistemas backend com Python. Uso
                inteligência artificial para transformar dados em soluções para
                o dia a dia.
              </p>
              <div className="buttons" data-aos="fade-up" data-aos-delay="200">
                <a className="btn primary" href="#projects">
                  Ver projetos <ArrowDown size={18} />
                </a>
                <a className="btn" href="#contact">
                  <Mail size={18} /> Entrar em contato
                </a>
              </div>
              <div className="social" data-aos="fade-up" data-aos-delay="250">
                <a href="https://github.com/VitorMiguel34" aria-label="GitHub">
                  <FaGithub />
                </a>
                <a
                  href="https://www.linkedin.com/in/victor-miguel-285686379/"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin />
                </a>
                <a
                  href="mailto:miguelvictor035@gmail.com"
                  aria-label="Enviar e-mail"
                >
                  <Mail size={23} />
                </a>
              </div>
            </div>
            <figure data-aos="zoom-in" data-aos-delay="150">
              <img src={portrait} alt="Retrato de Victor Miguel" />
              <div aria-hidden="true" className="orbit">
                <i>
                  <SiPython />
                </i>
                <i>
                  <Terminal />
                </i>
                <i>
                  <Database />
                </i>
              </div>
            </figure>
          </div>
        </section>

        <section className={section} id="about" aria-labelledby="about-title">
          <div
            data-aos="fade-up"
            className={`${wrap} grid gap-6 md:grid-cols-[1fr_1.25fr] md:gap-14`}
          >
            <div>
              <p className={eyebrow}>01 / Perfil</p>
              <h2
                className="text-3xl leading-tight tracking-tight sm:text-5xl"
                id="about-title"
              >
                Sobre mim<span>.</span>
              </h2>
            </div>
            <div className="space-y-4 leading-7 text-slate-300">
              <p>
                Curso Desenvolvimento de Sistemas no Campus Maceió do Instituto
                Federal de Alagoas (IFAL). Tenho interesse especial em ciência
                de dados e aprofundei meus conhecimentos na área por meio do
                Novo Ensino Suplementar (NES) da Universidade Federal de Alagoas
                (UFAL).
              </p>
              <p>
                Em projetos de software, desenvolvi APIs, trabalhei com bancos
                de dados e escrevi testes automatizados. Aplico programação
                estruturada e matemática em soluções de backend e inteligência
                artificial. Participo de projetos práticos e acadêmicos de
                engenharia de software, com atenção à arquitetura limpa, ao
                código legível, à otimização de desempenho e à integração
                contínua.
              </p>
            </div>
          </div>
        </section>

        <section className={section} id="skills" aria-labelledby="skills-title">
          <div className={wrap}>
            <p className={eyebrow}>02 / Competências</p>
            <h2
              className="text-3xl leading-tight tracking-tight sm:text-5xl"
              id="skills-title"
              data-aos="fade-up"
            >
              Tecnologias
            </h2>
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <RevealCard>
                <h3 className="text-xl leading-snug tracking-tight">
                  Linguagens
                </h3>
                <ul className={tags}>
                  <li>Python</li>
                  <li>JavaScript</li>
                  <li>TypeScript</li>
                  <li>HTML/CSS</li>
                </ul>
              </RevealCard>
              <RevealCard delay={50}>
                <h3 className="text-xl leading-snug tracking-tight">
                  Frameworks e ferramentas
                </h3>
                <ul className={tags}>
                  <li>Django</li>
                  <li>React</li>
                  <li>Node.js</li>
                  <li>Tailwind CSS</li>
                </ul>
              </RevealCard>
              <RevealCard delay={100}>
                <h3 className="text-xl leading-snug tracking-tight">
                  Bibliotecas e IA
                </h3>
                <ul className={tags}>
                  <li>Pandas</li>
                  <li>NumPy</li>
                  <li>Scikit-learn</li>
                  <li>TensorFlow</li>
                </ul>
              </RevealCard>
              <RevealCard delay={150}>
                <h3 className="text-xl leading-snug tracking-tight">
                  Versionamento
                </h3>
                <ul className={tags}>
                  <li>Git</li>
                  <li>GitHub</li>
                </ul>
              </RevealCard>
            </div>
          </div>
        </section>

        <section
          className={section}
          id="experience"
          aria-labelledby="experience-title"
        >
          <div className={wrap}>
            <p className={eyebrow}>03 / Formação</p>
            <h2
              className="text-3xl leading-tight tracking-tight sm:text-5xl"
              id="experience-title"
              data-aos="fade-up"
            >
              Trajetória e projetos
            </h2>
            <article
              data-aos="fade-up"
              className="mt-7 border-l-2 border-blue-400 pl-5 [&>p:last-child]:mt-2 [&>p:last-child]:text-slate-300"
            >
              <p className={eyebrow}>
                <time dateTime="2025">2025</time> – Presente
              </p>
              <h3 className="text-xl leading-snug tracking-tight">
                Desenvolvimento de Sistemas · IFAL – Campus Maceió
              </h3>
              <p>
                Formação com foco em fundamentos da informática, desenvolvimento
                web, APIs, bancos de dados, orientação a objetos e scripts.
              </p>
            </article>

            <div
              className="mt-10 [&>p]:mt-2 [&>p]:text-slate-300"
              id="projects"
              data-aos="fade-up"
            >
              <h3 className="text-xl leading-snug tracking-tight">Projetos</h3>
              <p>Plataformas web desenvolvidas com Python e Django.</p>
            </div>
            <div className="mt-7 grid gap-4 lg:grid-cols-3 [&_article]:bg-linear-to-br [&_article]:from-blue-950/50 [&_article_p]:mt-3 [&_article_p]:leading-7 [&_article_p]:text-slate-300">
              <RevealCard>
                <time className={eyebrow + " block"}>2025</time>
                <h3 className="text-xl leading-snug tracking-tight">Canguru</h3>
                <p>
                  O Canguru facilita o acesso de mães de bebês prematuros a
                  informações e orientações sobre os cuidados diários com os
                  recém-nascidos. O objetivo é apoiar as mães e promover o
                  bem-estar dos bebês.
                </p>
              </RevealCard>
              <RevealCard delay={50}>
                <time className={eyebrow + " block"}>2026</time>
                <h3 className="text-xl leading-snug tracking-tight">
                  SigmaChallenge
                </h3>
                <p>
                  O SigmaChallenge permite organizar e conduzir o processo
                  seletivo do ETAPA SigmaCamp. Realizado em Valinhos (SP), esse
                  programa de imersão científica reúne professores e
                  pesquisadores de todo o mundo nas áreas de ciência,
                  tecnologia, engenharia e matemática (STEM).
                </p>
              </RevealCard>
              <RevealCard delay={100}>
                <time className={eyebrow + " block"}>2026</time>
                <h3 className="text-xl leading-snug tracking-tight">Olimpo</h3>
                <p>
                  O Olimpo centraliza as informações das turmas e ajuda a
                  organizar as atividades acadêmicas. A plataforma simplifica a
                  gestão de programas educacionais como o NUTI e o Novo Ensino
                  Suplementar (NES).
                </p>
              </RevealCard>
            </div>
          </div>
        </section>

        <section
          className={section}
          id="contact"
          aria-labelledby="contact-title"
        >
          <div
            data-aos="fade-up"
            className={`${wrap} ${card} grid items-center gap-6 border-blue-300/20! bg-blue-950/45! lg:grid-cols-[1.2fr_1fr] lg:[&>div:last-child]:justify-end`}
          >
            <div>
              <h2
                className="text-3xl leading-tight tracking-tight sm:text-5xl"
                id="contact-title"
              >
                Vamos conversar?
              </h2>
              <p className="mt-3 max-w-xl leading-7 text-slate-300">
                Disponível para contribuir em projetos complexos, engenharia de
                dados backend e parcerias em automação com Python e IA.
              </p>
            </div>
            <div className={actions}>
              <a
                className={`${button} border-blue-400! bg-blue-400! text-slate-950 hover:bg-blue-300!`}
                href="mailto:miguelvictor035@gmail.com"
              >
                Enviar e-mail
              </a>
              <a className={button} href="https://github.com/VitorMiguel34">
                GitHub
              </a>
              <a
                className={button}
                href="https://www.linkedin.com/in/victor-miguel-285686379/"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 text-sm text-slate-300 [&_a:hover]:text-blue-400">
        <div
          className={`${wrap} flex flex-wrap items-center justify-between gap-3 py-6`}
        >
          <p>&copy; 2026 Victor Miguel. Todos os direitos reservados.</p>
          <a href="#home">Voltar ao topo</a>
        </div>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<Portfolio />);
