"use client";

import { Mail, X as XIcon, MessageCircle } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTo = (id: string) => {
    if (typeof window !== "undefined") {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer
      style={{
        borderTop: "1px solid rgba(124,58,237,0.1)",
        background: "#06060E",
        padding: "3rem 0 2rem",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "0 1.5rem",
        }}
      >
        {/* Top row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "2rem",
            marginBottom: "2.5rem",
          }}
        >
          {/* Wordmark */}
          <div>
            <div
              style={{
                fontWeight: 800,
                fontSize: "1.5rem",
                letterSpacing: "0.12em",
                background: "linear-gradient(135deg, #C4B5FD 0%, #A78BFA 50%, #7C3AED 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                marginBottom: "0.25rem",
              }}
            >
              BLAQ
            </div>
            <div
              style={{
                fontSize: "0.78rem",
                color: "var(--text-muted)",
                fontWeight: 500,
              }}
            >
              Growth Strategist · Creator · Web3
            </div>
          </div>

          {/* Nav links */}
          <nav>
            <ul
              style={{
                display: "flex",
                gap: "1.75rem",
                listStyle: "none",
                flexWrap: "wrap",
              }}
            >
              {[
                { label: "Home", id: "home" },
                { label: "About", id: "about" },
                { label: "Work", id: "work" },
                { label: "Services", id: "services" },
                { label: "Contact", id: "contact" },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => scrollTo(item.id)}
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      fontSize: "0.82rem",
                      fontWeight: 500,
                      color: "var(--text-muted)",
                      fontFamily: "inherit",
                      transition: "color 0.2s ease",
                      padding: 0,
                    }}
                    onMouseEnter={(e) => {
                      (e.target as HTMLElement).style.color = "var(--text-secondary)";
                    }}
                    onMouseLeave={(e) => {
                      (e.target as HTMLElement).style.color = "var(--text-muted)";
                    }}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social icons */}
          <div style={{ display: "flex", gap: "0.6rem" }}>
            {[
              { icon: <Mail size={16} />, href: "mailto:0xblaqq@gmail.com", label: "Email" },
              { icon: <XIcon size={16} />, href: "https://twitter.com/0xblaqq", label: "Twitter" },
              { icon: <MessageCircle size={16} />, href: "https://t.me/Oxblaqq", label: "Telegram" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={s.label}
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "8px",
                  border: "1px solid rgba(124,58,237,0.15)",
                  background: "rgba(124,58,237,0.05)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--text-muted)",
                  textDecoration: "none",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.color = "white";
                  el.style.borderColor = "rgba(124,58,237,0.4)";
                  el.style.background = "rgba(124,58,237,0.1)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.color = "var(--text-muted)";
                  el.style.borderColor = "rgba(124,58,237,0.15)";
                  el.style.background = "rgba(124,58,237,0.05)";
                }}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="divider" style={{ marginBottom: "1.5rem" }} />

        {/* Bottom row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "0.75rem",
          }}
        >
          <p
            style={{
              fontSize: "0.78rem",
              color: "var(--text-muted)",
            }}
          >
            © {year} BLAQ. All rights reserved.
          </p>
          <p
            style={{
              fontSize: "0.78rem",
              color: "rgba(95,95,122,0.5)",
            }}
          >
            Built for Web3 founders.
          </p>
        </div>
      </div>
    </footer>
  );
}
