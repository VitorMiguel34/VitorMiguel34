import React, { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ArrowRight, ArrowUpRight, Mail, X } from "lucide-react";
import { email, github, projects } from "./content.js";

export default function Projects() {
  const [index, setIndex] = useState(0);
  const dialog = useRef(null);
  const selected = projects[index];

  function showProject(next) {
    // Set the accessible title before the browser moves focus into the dialog.
    flushSync(() => setIndex(next));
    const modal = dialog.current;
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
  }

  return (
    <section
      className="wrap block-section"
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className="section-head flex items-center justify-between gap-4">
        <h2 id="projects-title">
          Projetos<span> selecionados</span>
        </h2>
        <a className="text-link" href={github + "?tab=repositories"}>
          Mais no GitHub <ArrowUpRight size={18} />
        </a>
      </div>
      <div className="project-grid grid md:grid-cols-3">
        {projects.map((project, i) => (
          <article key={project.id} className="project">
            <h3>
              <button
                aria-label={"Ver detalhes de " + project.name}
                aria-haspopup="dialog"
                onClick={() => showProject(i)}
              >
                {project.name}
                <ArrowUpRight size={23} />
              </button>
            </h3>
            <p>{project.summary}</p>
            <div className="meta">
              <time>{project.year}</time>
              <span>Python</span>
              <span>Django</span>
            </div>
          </article>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="project-title"
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="project-details">
          <div className="detail-actions">
            <button
              className="icon-button close"
              aria-label="Fechar detalhes"
              onClick={() => dialog.current.close()}
            >
              <X />
            </button>
          </div>
          <div className="detail-text">
            <div className="meta">
              <time>{selected.year}</time>
              <span>{selected.area}</span>
            </div>
            <h2 id="project-title" aria-live="polite">
              {selected.name}
            </h2>
            <p>{selected.context}</p>
            <p>{selected.solution}</p>
            <p className="built-with">Plataforma web em Python e Django.</p>
            <div className="detail-links flex flex-wrap items-center justify-between gap-3">
              <a
                className="text-link"
                href={`mailto:${email}?subject=Projeto%20${selected.name}`}
              >
                <Mail size={18} /> Falar sobre o projeto
              </a>
              <button
                className="text-link"
                onClick={() => showProject((index + 1) % projects.length)}
              >
                Próximo projeto <ArrowRight size={17} />
              </button>
            </div>
          </div>
        </div>
      </dialog>
    </section>
  );
}
