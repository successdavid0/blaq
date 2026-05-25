"use client";

import { FileText, Users, Megaphone, Palette, ArrowRight } from "lucide-react";

const services = [
  {
    icon: <FileText size={24} />,
    title: "Content Strategy",
    description:
      "Creating content that attracts attention and builds audiences. From positioning and narrative to editorial calendars and channel playbooks — everything you need to own your niche.",
    bestFor: "Projects that need a consistent voice and a content engine that compounds.",
    tags: ["Threads", "Positioning", "Editorial", "SEO"],
  },
  {
    icon: <Users size={24} />,
    title: "Community Building",
    description:
      "Growing and engaging Web3 communities that stay. Server architecture, moderation frameworks, ambassador programs, and retention strategies designed for real participation.",
    bestFor: "Protocols and DAOs building loyal communities — not just follower counts.",
    tags: ["Discord", "Telegram", "Ambassador", "DAO"],
  },
  {
    icon: <Megaphone size={24} />,
    title: "Growth Marketing",
    description:
      "Campaigns, partnerships, and creative strategies that drive results. KOL coordination, raid campaigns, referral mechanics, and launch activations that create real momentum.",
    bestFor: "Teams launching or scaling — who need growth that's measurable and repeatable.",
    tags: ["Campaigns", "KOLs", "TGE", "Partnerships"],
  },
  {
    icon: <Palette size={24} />,
    title: "Creative Marketing",
    description:
      "Narrative-driven content and brand storytelling for Web3 projects. Building a brand identity that resonates — from visual direction to the words that define how you sound.",
    bestFor: "Founders who want their project to be remembered, not just noticed.",
    tags: ["Branding", "Narrative", "Copywriting", "Identity"],
  },
];

export default function ServicesSection() {
  return (
    <section id="services" style={{ padding: "120px 0", position: "relative" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 55% 55% at 50% 50%, rgba(124,58,237,0.05) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "0 1.5rem",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <div
            className="section-label"
            style={{ justifyContent: "center" }}
          >
            <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <span style={{ width: "22px", height: "1px", background: "var(--accent-purple-light)", display: "inline-block" }} />
              Services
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
            What I bring
            <br />
            <span className="gradient-text">to your project.</span>
          </h2>
          <p
            style={{
              fontSize: "0.975rem",
              color: "var(--text-muted)",
              maxWidth: "480px",
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            Four core capabilities. One goal: making your project grow in ways that stick.
          </p>
        </div>

        {/* Services grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "1.25rem",
            marginBottom: "4rem",
          }}
          className="services-grid"
        >
          {services.map((service, i) => (
            <div key={service.title} className="service-card">
              {/* Icon */}
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "12px",
                  background: "rgba(124,58,237,0.12)",
                  border: "1px solid rgba(124,58,237,0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--accent-purple-light)",
                  marginBottom: "1.25rem",
                }}
              >
                {service.icon}
              </div>

              {/* Index */}
              <div
                style={{
                  position: "absolute",
                  top: "1.5rem",
                  right: "1.75rem",
                  fontSize: "0.65rem",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  color: "rgba(124,58,237,0.3)",
                }}
              >
                0{i + 1}
              </div>

              <h3
                style={{
                  fontSize: "1.15rem",
                  fontWeight: 800,
                  color: "var(--text-primary)",
                  marginBottom: "0.75rem",
                  letterSpacing: "-0.01em",
                }}
              >
                {service.title}
              </h3>

              <p
                style={{
                  fontSize: "0.875rem",
                  color: "var(--text-secondary)",
                  lineHeight: 1.7,
                  marginBottom: "1.25rem",
                }}
              >
                {service.description}
              </p>

              {/* Tags */}
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.4rem",
                  marginBottom: "1.25rem",
                }}
              >
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontSize: "0.68rem",
                      fontWeight: 600,
                      letterSpacing: "0.08em",
                      color: "var(--text-muted)",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.06)",
                      borderRadius: "4px",
                      padding: "0.18rem 0.5rem",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Best for */}
              <div
                style={{
                  borderTop: "1px solid rgba(124,58,237,0.08)",
                  paddingTop: "1rem",
                  display: "flex",
                  gap: "0.5rem",
                  alignItems: "flex-start",
                }}
              >
                <span
                  style={{
                    fontSize: "0.68rem",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "var(--accent-purple-light)",
                    whiteSpace: "nowrap",
                    marginTop: "1px",
                  }}
                >
                  Best for
                </span>
                <span
                  style={{
                    fontSize: "0.8rem",
                    color: "var(--text-muted)",
                    lineHeight: 1.5,
                  }}
                >
                  {service.bestFor}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA banner */}
        <div
          style={{
            background: "linear-gradient(135deg, rgba(124,58,237,0.12) 0%, rgba(91,79,233,0.08) 100%)",
            border: "1px solid rgba(124,58,237,0.2)",
            borderRadius: "16px",
            padding: "2.5rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1.5rem",
          }}
        >
          <div>
            <h3
              style={{
                fontSize: "1.4rem",
                fontWeight: 800,
                color: "var(--text-primary)",
                marginBottom: "0.4rem",
              }}
            >
              Ready to grow? Let&apos;s work.
            </h3>
            <p style={{ fontSize: "0.875rem", color: "var(--text-muted)" }}>
              Tell me about your project and what you&apos;re trying to achieve.
            </p>
          </div>
          <a href="mailto:0xblaqq@gmail.com" className="btn-primary" style={{ flexShrink: 0 }}>
            Start a conversation
            <ArrowRight size={15} />
          </a>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .services-grid {
            grid-template-columns: 1fr !important;
          }
          .section-label {
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
}
