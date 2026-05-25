"use client";

import { useState } from "react";
import { Mail, Send, X as XIcon, MessageCircle, CheckCircle } from "lucide-react";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate send (replace with actual form service)
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  };

  const contactLinks = [
    {
      icon: <Mail size={18} />,
      label: "Email",
      value: "0xblaqq@gmail.com",
      href: "mailto:0xblaqq@gmail.com",
      display: "0xblaqq@gmail.com",
    },
    {
      icon: <MessageCircle size={18} />,
      label: "Telegram",
      value: "@Oxblaqq",
      href: "https://t.me/Oxblaqq",
      display: "@Oxblaqq",
    },
    {
      icon: <XIcon size={18} />,
      label: "X / Twitter",
      value: "@0xblaqq",
      href: "https://twitter.com/0xblaqq",
      display: "@0xblaqq",
    },
  ];

  return (
    <section id="contact" style={{ padding: "120px 0", position: "relative" }}>
      {/* BG gradient */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "#0A0A12",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 50% 60% at 50% 50%, rgba(124,58,237,0.07) 0%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          padding: "0 1.5rem",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <div
            className="section-label"
            style={{ justifyContent: "center" }}
          >
            <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
              <span
                style={{
                  width: "22px",
                  height: "1px",
                  background: "var(--accent-purple-light)",
                  display: "inline-block",
                }}
              />
              Contact
            </span>
          </div>
          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 2.8rem)",
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              color: "var(--text-primary)",
              marginBottom: "1rem",
            }}
          >
            Have a project or
            <br />
            <span className="gradient-text">opportunity? Let&apos;s talk.</span>
          </h2>
          <p
            style={{
              fontSize: "0.975rem",
              color: "var(--text-muted)",
              maxWidth: "440px",
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            I&apos;m always open to the right collaboration. Reach out and tell me what you&apos;re building.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "3rem",
            alignItems: "start",
          }}
          className="contact-grid"
        >
          {/* Left — Direct links */}
          <div>
            <div
              style={{
                marginBottom: "2rem",
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
              }}
            >
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="social-link"
                  style={{ textDecoration: "none" }}
                >
                  <span
                    style={{
                      color: "var(--accent-purple-light)",
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    {link.icon}
                  </span>
                  <span style={{ display: "flex", flexDirection: "column", flex: 1 }}>
                    <span
                      style={{
                        fontSize: "0.7rem",
                        fontWeight: 700,
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        color: "var(--text-muted)",
                      }}
                    >
                      {link.label}
                    </span>
                    <span
                      style={{
                        fontSize: "0.875rem",
                        fontWeight: 500,
                        color: "var(--text-primary)",
                      }}
                    >
                      {link.display}
                    </span>
                  </span>
                </a>
              ))}
            </div>

            {/* Note */}
            <div
              style={{
                background: "rgba(124,58,237,0.06)",
                border: "1px solid rgba(124,58,237,0.12)",
                borderRadius: "10px",
                padding: "1.25rem",
              }}
            >
              <p
                style={{
                  fontSize: "0.825rem",
                  color: "var(--text-muted)",
                  lineHeight: 1.65,
                }}
              >
                💬{" "}
                <strong style={{ color: "var(--text-secondary)", fontWeight: 600 }}>
                  Response time:
                </strong>{" "}
                Usually within 24 hours. Best for quick reach: Telegram or Twitter DMs.
              </p>
            </div>
          </div>

          {/* Right — Form */}
          <div>
            {sent ? (
              <div
                style={{
                  background: "rgba(74,222,128,0.06)",
                  border: "1px solid rgba(74,222,128,0.2)",
                  borderRadius: "14px",
                  padding: "2.5rem",
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "0.75rem",
                }}
              >
                <CheckCircle size={36} style={{ color: "#4ADE80" }} />
                <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--text-primary)" }}>
                  Message sent!
                </h3>
                <p style={{ fontSize: "0.875rem", color: "var(--text-muted)", lineHeight: 1.6 }}>
                  Thanks for reaching out. I&apos;ll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="btn-secondary"
                  style={{ marginTop: "0.5rem", fontSize: "0.8rem", padding: "0.5rem 1.2rem" }}
                >
                  Send another
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1rem",
                }}
              >
                <div>
                  <label
                    htmlFor="name"
                    style={{
                      display: "block",
                      fontSize: "0.78rem",
                      fontWeight: 600,
                      letterSpacing: "0.06em",
                      color: "var(--text-secondary)",
                      marginBottom: "0.4rem",
                    }}
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="form-input"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    style={{
                      display: "block",
                      fontSize: "0.78rem",
                      fontWeight: 600,
                      letterSpacing: "0.06em",
                      color: "var(--text-secondary)",
                      marginBottom: "0.4rem",
                    }}
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="form-input"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    style={{
                      display: "block",
                      fontSize: "0.78rem",
                      fontWeight: 600,
                      letterSpacing: "0.06em",
                      color: "var(--text-secondary)",
                      marginBottom: "0.4rem",
                    }}
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project and what you need..."
                    rows={5}
                    className="form-input"
                    style={{ resize: "vertical", minHeight: "130px" }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary"
                  style={{
                    justifyContent: "center",
                    opacity: loading ? 0.7 : 1,
                    cursor: loading ? "wait" : "pointer",
                  }}
                >
                  {loading ? (
                    "Sending..."
                  ) : (
                    <>
                      Send message
                      <Send size={15} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
