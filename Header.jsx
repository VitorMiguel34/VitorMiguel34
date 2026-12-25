import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";

const sections = [
  ["home", "Início"],
  ["projects", "Projetos"],
  ["about", "Sobre"],
  ["skills", "Tecnologias"],
  ["experience", "Formação"],
];

function useActiveSection() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const targets = [...sections.map(([id]) => id), "contact"].map((id) =>
      document.getElementById(id),
    );
    const hashTarget = () =>
      targets.find((node) => "#" + node.id === location.hash);
    function update() {
      const atEnd =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;
      const headerHeight = targets[0].offsetTop;
      // Tall screens can reach the same scroll position for two different links.
      if (atEnd) {
        const target = hashTarget();
        setActive(
          target?.getBoundingClientRect().top >= headerHeight - 2
            ? target.id
            : "contact",
        );
        return;
      }
      const current = targets.findLast(
        (node) => node.getBoundingClientRect().top <= headerHeight + 40,
      );
      setActive(current?.id ?? "home");
    }
    hashTarget()?.scrollIntoView({ behavior: "instant" });
    update();
    window.addEventListener("hashchange", update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("hashchange", update);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return active;
}

function ThemeToggle() {
  const [dark, setDark] = useState(
    document.documentElement.dataset.theme === "dark",
  );

  function toggle() {
    const theme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content =
      getComputedStyle(document.documentElement)
        .getPropertyValue("--paper")
        .trim();
    setDark(!dark);
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // The selected theme still applies when storage is disabled.
    }
  }

  return (
    <button
      className="icon-button theme-toggle"
      onClick={toggle}
      aria-label={dark ? "Ativar tema claro" : "Ativar tema escuro"}
    >
      {dark ? <Sun size={20} /> : <Moon size={19} />}
    </button>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const header = useRef(null);
  const toggle = useRef(null);

  useEffect(() => {
    if (!open) return;
    function dismiss(event) {
      if (!header.current.contains(event.target)) setOpen(false);
    }
    const desktop = window.matchMedia("(min-width: 901px)");
    const close = () => setOpen(false);
    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open]);

  return (
    <header
      className="site-header"
      ref={header}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current.focus();
        }
      }}
    >
      <div className="wrap bar">
        <a
          href="#home"
          className="brand"
          aria-label="Victor.dev, início"
          onClick={() => setOpen(false)}
        >
          Victor<span>.dev</span>
        </a>
        <button
          ref={toggle}
          className="icon-button menu-toggle"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-controls="navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav aria-label="Navegação principal" id="navigation" data-open={open}>
          {sections.map(([id, label]) => (
            <a
              key={id}
              href={"#" + id}
              aria-current={active === id ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions flex items-center">
          <ThemeToggle />
          <a
            className="button header-contact"
            href="#contact"
            aria-current={active === "contact" ? "location" : undefined}
            onClick={() => setOpen(false)}
          >
            Contato <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </header>
  );
}
