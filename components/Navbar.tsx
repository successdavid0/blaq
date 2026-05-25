"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ["home", "about", "work", "services", "contact"];
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: "all 0.3s ease",
        backgroundColor: scrolled ? "rgba(8,8,15,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(124,58,237,0.1)" : "1px solid transparent",
      }}
    >
      <nav
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "0 1.5rem",
          height: "64px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Wordmark */}
        <Link
          href="#home"
          onClick={() => handleNav("#home")}
          style={{
            fontWeight: 800,
            fontSize: "1.35rem",
            letterSpacing: "0.12em",
            color: "#F1F0FF",
            textDecoration: "none",
            background: "linear-gradient(135deg, #C4B5FD 0%, #A78BFA 50%, #7C3AED 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          BLAQ
        </Link>

        {/* Desktop nav */}
        <ul
          style={{
            display: "flex",
            alignItems: "center",
            gap: "2.25rem",
            listStyle: "none",
          }}
          className="hidden md:flex"
        >
          {navItems.map((item) => (
            <li key={item.label}>
              <button
                onClick={() => handleNav(item.href)}
                className="nav-link"
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color:
                    active === item.href.replace("#", "")
                      ? "var(--accent-purple-light)"
                      : "var(--text-secondary)",
                  fontFamily: "inherit",
                }}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="mailto:0xblaqq@gmail.com"
          className="btn-primary hidden md:inline-flex"
          style={{ padding: "0.5rem 1.2rem", fontSize: "0.8rem" }}
        >
          Let&apos;s Talk
        </a>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden"
          style={{
            background: "none",
            border: "none",
            color: "var(--text-primary)",
            cursor: "pointer",
            padding: "0.25rem",
          }}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          style={{
            backgroundColor: "rgba(8,8,15,0.98)",
            backdropFilter: "blur(20px)",
            borderTop: "1px solid rgba(124,58,237,0.1)",
            padding: "1.25rem 1.5rem 1.5rem",
          }}
          className="md:hidden"
        >
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.25rem" }}>
            {navItems.map((item) => (
              <li key={item.label}>
                <button
                  onClick={() => handleNav(item.href)}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color:
                      active === item.href.replace("#", "")
                        ? "var(--accent-purple-light)"
                        : "var(--text-secondary)",
                    fontFamily: "inherit",
                    fontSize: "0.95rem",
                    fontWeight: 500,
                    padding: "0.65rem 0",
                    borderBottom: "1px solid rgba(124,58,237,0.07)",
                    transition: "color 0.2s ease",
                  }}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
          <div style={{ marginTop: "1.25rem" }}>
            <a href="mailto:0xblaqq@gmail.com" className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
              Let&apos;s Talk
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
