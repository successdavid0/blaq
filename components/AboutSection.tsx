"use client";

import Image from "next/image";
import { Zap, Users, BarChart3, Globe } from "lucide-react";

const traits = [
  {
    icon: <Zap size={18} />,
    title: "Strategy First",
    desc: "Every move starts with a clear goal. No noise, just outcomes.",
  },
  {
    icon: <Users size={18} />,
    title: "Community-Led",
    desc: "Real growth comes from people who believe in the mission.",
  },
  {
    icon: <BarChart3 size={18} />,
    title: "Results-Driven",
    desc: "Metrics that matter — not followers, but momentum.",
  },
  {
    icon: <Globe size={18} />,
    title: "Web3 Native",
    desc: "Built in the space. Speaks the language. Understands the culture.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" style={{ padding: "120px 0", position: "relative" }}>
      {/* Section bg tint */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 50% 60% at 15% 50%, rgba(124,58,237,0.05) 0%, transparent 70%)",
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
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "5rem",
            alignItems: "center",
          }}
          className="about-grid"
        >
          {/* Image side */}
          <div style={{ position: "relative" }} className="about-image">
            {/* Card bg */}
            <div
              style={{
                position: "relative",
                borderRadius: "20px",
                overflow: "hidden",
                border: "1px solid rgba(124,58,237,0.15)",
                background: "var(--bg-card)",
              }}
            >
              <div style={{ position: "relative", width: "100%", paddingBottom: "105%" }}>
                <Image
                  src="/pfp.jpg"
                  alt="BLAQ"
                  fill
                  style={{ objectFit: "cover", objectPosition: "top center" }}
                  sizes="(max-width: 768px) 100vw, 500px"
                />
                {/* Gradient overlay */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, rgba(8,8,15,0.7) 0%, transparent 60%)",
                  }}
                />
              </div>

              {/* Bottom tag */}
              <div
                style={{
                  position: "absolute",
                  bottom: "1.5rem",
                  left: "1.5rem",
                  right: "1.5rem",
                  background: "rgba(8,8,15,0.85)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid rgba(124,58,237,0.2)",
                  borderRadius: "12px",
                  padding: "1rem 1.25rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                }}
              >
                <div
                  style={{
                    width: "38px",
                    height: "38px",
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #7C3AED, #5B4FE9)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    fontSize: "1rem",
                    fontWeight: 800,
                    color: "white",
                  }}
                >
                  B
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: "0.9rem", color: "white" }}>
                    BLAQ
                  </div>
                  <div
                    style={{
                      fontSize: "0.75rem",
                      color: "var(--accent-purple-light)",
                      fontWeight: 500,
                    }}
                  >
                    Growth Strategist · Creator
                  </div>
                </div>
              </div>
            </div>

            {/* Floating accent element */}
            <div
              style={{
                position: "absolute",
                top: "-20px",
                right: "-20px",
                width: "100px",
                height: "100px",
                borderRadius: "50%",
                border: "1px solid rgba(124,58,237,0.2)",
                pointerEvents: "none",
              }}
            />
            <div
              style={{
                position: "absolute",
                top: "-8px",
                right: "-8px",
                width: "76px",
                height: "76px",
                borderRadius: "50%",
                border: "1px solid rgba(124,58,237,0.12)",
                pointerEvents: "none",
              }}
            />
          </div>

          {/* Text side */}
          <div>
            <div className="section-label">About</div>
            <h2
              style={{
                fontSize: "clamp(2rem, 4vw, 2.8rem)",
                fontWeight: 800,
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
                marginBottom: "1.5rem",
                color: "var(--text-primary)",
              }}
            >
              Built in Web3.
              <br />
              <span className="gradient-text">Driven by outcomes.</span>
            </h2>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "1.1rem",
                marginBottom: "2.5rem",
              }}
            >
              <p
                style={{
                  fontSize: "0.975rem",
                  color: "var(--text-secondary)",
                  lineHeight: 1.8,
                }}
              >
                I&apos;m Blaq — a growth strategist and creator who lives and breathes Web3. My work sits at the intersection of strategy, content, and community: three things most projects treat separately, and why most projects stall.
              </p>
              <p
                style={{
                  fontSize: "0.975rem",
                  color: "var(--text-secondary)",
                  lineHeight: 1.8,
                }}
              >
                I&apos;ve spent years inside the space — not just observing it, but building it. I know how communities think, how narratives spread, and what actually moves people to show up, stay, and advocate.
              </p>
              <p
                style={{
                  fontSize: "0.975rem",
                  color: "var(--text-secondary)",
                  lineHeight: 1.8,
                }}
              >
                What makes my work different: I don&apos;t separate strategy from execution. I write the copy, build the campaigns, grow the communities, and track what&apos;s working — all with one goal in mind: building something that lasts longer than the hype cycle.
              </p>
            </div>

            {/* Traits */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "1rem",
              }}
            >
              {traits.map((t) => (
                <div
                  key={t.title}
                  style={{
                    background: "rgba(124,58,237,0.05)",
                    border: "1px solid rgba(124,58,237,0.1)",
                    borderRadius: "10px",
                    padding: "1rem",
                    transition: "all 0.25s ease",
                  }}
                  className="card-hover"
                >
                  <div
                    style={{
                      color: "var(--accent-purple-light)",
                      marginBottom: "0.5rem",
                    }}
                  >
                    {t.icon}
                  </div>
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: "0.85rem",
                      color: "var(--text-primary)",
                      marginBottom: "0.25rem",
                    }}
                  >
                    {t.title}
                  </div>
                  <div
                    style={{
                      fontSize: "0.78rem",
                      color: "var(--text-muted)",
                      lineHeight: 1.5,
                    }}
                  >
                    {t.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
          .about-image {
            order: -1;
          }
        }
      `}</style>
    </section>
  );
}
