"use client";

import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";

export default function HeroSection() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="home"
      className="hero-gradient"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        paddingTop: "80px",
        paddingBottom: "80px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle grid background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(124,58,237,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          pointerEvents: "none",
        }}
      />

      {/* Purple orb */}
      <div
        style={{
          position: "absolute",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(91,79,233,0.12) 0%, transparent 70%)",
          top: "10%",
          right: "5%",
          pointerEvents: "none",
          filter: "blur(40px)",
        }}
      />

      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "0 1.5rem",
          width: "100%",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto",
            alignItems: "center",
            gap: "4rem",
          }}
          className="hero-grid"
        >
          {/* Text content */}
          <div style={{ maxWidth: "620px" }}>
            {/* Available badge */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                background: "rgba(124,58,237,0.1)",
                border: "1px solid rgba(124,58,237,0.2)",
                borderRadius: "100px",
                padding: "0.35rem 0.9rem",
                marginBottom: "2rem",
              }}
            >
              <span
                style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  background: "#4ADE80",
                  boxShadow: "0 0 8px rgba(74,222,128,0.6)",
                  animation: "pulse 2s infinite",
                }}
              />
              <span
                style={{
                  fontSize: "0.72rem",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  color: "var(--text-secondary)",
                  textTransform: "uppercase",
                }}
              >
                Open to collaborations
              </span>
            </div>

            {/* Name */}
            <h1
              style={{
                fontSize: "clamp(3rem, 7vw, 5.5rem)",
                fontWeight: 800,
                lineHeight: 1.0,
                letterSpacing: "-0.02em",
                marginBottom: "0.5rem",
                background: "linear-gradient(135deg, #FFFFFF 0%, #E0D9FF 60%, #A78BFA 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              BLAQ
            </h1>

            {/* Role */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.6rem",
                marginBottom: "1.75rem",
                flexWrap: "wrap",
              }}
            >
              <span
                style={{
                  fontSize: "clamp(0.95rem, 2vw, 1.1rem)",
                  fontWeight: 600,
                  color: "var(--accent-purple-light)",
                  letterSpacing: "0.05em",
                }}
              >
                Growth Strategist
              </span>
              <span style={{ color: "rgba(124,58,237,0.5)", fontSize: "1.2rem" }}>·</span>
              <span
                style={{
                  fontSize: "clamp(0.95rem, 2vw, 1.1rem)",
                  fontWeight: 600,
                  color: "var(--accent-purple-light)",
                  letterSpacing: "0.05em",
                }}
              >
                Creator
              </span>
            </div>

            {/* Tagline */}
            <p
              style={{
                fontSize: "clamp(1rem, 2.2vw, 1.2rem)",
                fontWeight: 400,
                color: "var(--text-secondary)",
                lineHeight: 1.7,
                marginBottom: "0.75rem",
                maxWidth: "520px",
              }}
            >
              I help Web3 projects grow audiences, build communities, and create content that actually converts.
            </p>
            <p
              style={{
                fontSize: "clamp(0.875rem, 1.8vw, 1rem)",
                color: "var(--text-muted)",
                lineHeight: 1.7,
                marginBottom: "2.5rem",
                maxWidth: "500px",
              }}
            >
              Strategy-first. Results-driven. Built for founders who want real momentum — not vanity metrics.
            </p>

            {/* CTAs */}
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <button onClick={() => scrollTo("work")} className="btn-primary">
                View my work
                <ArrowRight size={16} />
              </button>
              <button onClick={() => scrollTo("contact")} className="btn-secondary">
                <MessageCircle size={16} />
                Let&apos;s talk
              </button>
            </div>

            {/* Stats */}
            <div
              style={{
                display: "flex",
                gap: "2.5rem",
                marginTop: "3.5rem",
                paddingTop: "2rem",
                borderTop: "1px solid rgba(124,58,237,0.12)",
                flexWrap: "wrap",
              }}
            >
              {[
                { value: "5+", label: "Years in Web3" },
                { value: "20+", label: "Projects Grown" },
                { value: "100K+", label: "Audience Built" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div
                    style={{
                      fontSize: "1.6rem",
                      fontWeight: 800,
                      background: "linear-gradient(135deg, #C4B5FD 0%, #7C3AED 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                      lineHeight: 1.1,
                    }}
                  >
                    {stat.value}
                  </div>
                  <div
                    style={{
                      fontSize: "0.78rem",
                      color: "var(--text-muted)",
                      fontWeight: 500,
                      letterSpacing: "0.03em",
                      marginTop: "0.2rem",
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* PFP */}
          <div
            className="hero-pfp"
            style={{
              position: "relative",
              flexShrink: 0,
            }}
          >
            {/* Glow ring */}
            <div
              style={{
                position: "absolute",
                inset: "-3px",
                borderRadius: "50%",
                background: "linear-gradient(135deg, #7C3AED, #5B4FE9, #A78BFA, #7C3AED)",
                backgroundSize: "200% 200%",
                animation: "gradientRotate 4s linear infinite",
                zIndex: 0,
              }}
            />
            <div
              style={{
                position: "relative",
                width: "280px",
                height: "280px",
                borderRadius: "50%",
                overflow: "hidden",
                border: "3px solid var(--bg-primary)",
                zIndex: 1,
              }}
            >
              <Image
                src="/pfp.jpg"
                alt="BLAQ — Growth Strategist & Creator"
                fill
                style={{ objectFit: "cover" }}
                priority
                sizes="280px"
              />
            </div>

            {/* Floating label */}
            <div
              style={{
                position: "absolute",
                bottom: "-12px",
                left: "50%",
                transform: "translateX(-50%)",
                background: "linear-gradient(135deg, #7C3AED, #5B4FE9)",
                color: "white",
                fontSize: "0.72rem",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                padding: "0.35rem 1rem",
                borderRadius: "100px",
                whiteSpace: "nowrap",
                zIndex: 2,
                boxShadow: "0 4px 16px rgba(124,58,237,0.4)",
              }}
            >
              Web3 Growth
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        @keyframes gradientRotate {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @media (max-width: 768px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            text-align: center;
          }
          .hero-pfp {
            order: -1;
            display: flex;
            justify-content: center;
          }
          .hero-pfp > div:first-child,
          .hero-pfp > div:nth-child(2) {
            width: 200px !important;
            height: 200px !important;
          }
        }
      `}</style>
    </section>
  );
}
