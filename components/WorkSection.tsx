"use client";

import Image from "next/image";
import { ExternalLink, TrendingUp, Users, MessageSquare, Megaphone, BarChart3 } from "lucide-react";

const categoryIcons: Record<string, React.ReactNode> = {
  "Growth Strategy": <TrendingUp size={14} />,
  "Community": <Users size={14} />,
  "Content": <MessageSquare size={14} />,
  "Campaign": <Megaphone size={14} />,
  "Engagement": <BarChart3 size={14} />,
};

const works = [
  {
    title: "Layer 2 Protocol Launch",
    category: "Growth Strategy",
    context:
      "Led the go-to-market strategy for a new L2 protocol entering a crowded market. Designed the narrative framework, onboarding funnel, and initial community architecture from zero.",
    result: "12K community members in 6 weeks",
    metric: "12K",
    metricLabel: "Members",
    tags: ["GTM", "Narrative", "Web3"],
  },
  {
    title: "NFT Project Community Turnaround",
    category: "Community",
    context:
      "Took over a struggling NFT project's community that had lost trust after a failed roadmap. Rebuilt engagement through transparent communication, consistent content, and holder-first initiatives.",
    result: "Engagement up 340% in 30 days",
    metric: "340%",
    metricLabel: "Engagement",
    tags: ["Community", "NFT", "Retention"],
  },
  {
    title: "DeFi Protocol Content Strategy",
    category: "Content",
    context:
      "Developed a full content calendar and creator strategy for a DeFi protocol looking to educate and grow its user base. Built educational threads, explainers, and partnerships with KOLs.",
    result: "3x growth in organic Twitter reach",
    metric: "3×",
    metricLabel: "Organic Reach",
    tags: ["DeFi", "Content", "Twitter"],
  },
  {
    title: "GameFi Ambassador Program",
    category: "Campaign",
    context:
      "Designed and launched a structured ambassador program for a GameFi project. Recruited, onboarded, and managed 40+ ambassadors across 8 regions with clear KPIs and incentive structures.",
    result: "40+ ambassadors, 5 regions activated",
    metric: "40+",
    metricLabel: "Ambassadors",
    tags: ["GameFi", "Campaign", "Web3"],
  },
  {
    title: "Token TGE Growth Campaign",
    category: "Growth Strategy",
    context:
      "Ran a full pre-TGE growth campaign including influencer coordination, community raids, thread campaigns, and countdown activations to maximize launch-day visibility and holder count.",
    result: "Top 5 trending on launch day",
    metric: "#5",
    metricLabel: "Trending",
    tags: ["TGE", "Launch", "Marketing"],
  },
];

export default function WorkSection() {
  return (
    <section id="work" style={{ padding: "120px 0", position: "relative" }}>
      {/* Section bg */}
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
            "radial-gradient(ellipse 60% 50% at 70% 50%, rgba(124,58,237,0.06) 0%, transparent 70%)",
          zIndex: 0,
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
        <div style={{ marginBottom: "4rem" }}>
          <div className="section-label">Proof of Work</div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              flexWrap: "wrap",
              gap: "1rem",
            }}
          >
            <h2
              style={{
                fontSize: "clamp(2rem, 4vw, 2.8rem)",
                fontWeight: 800,
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
                color: "var(--text-primary)",
              }}
            >
              Five pieces.
              <br />
              <span className="gradient-text">Real outcomes.</span>
            </h2>
            <p
              style={{
                fontSize: "0.9rem",
                color: "var(--text-muted)",
                maxWidth: "320px",
                lineHeight: 1.6,
                textAlign: "right",
              }}
              className="work-desc"
            >
              Quality over quantity. Every project shown here delivered a clear, measurable result.
            </p>
          </div>
        </div>

        {/* Featured card — first item */}
        <div
          style={{
            background: "var(--bg-card)",
            border: "1px solid rgba(124,58,237,0.2)",
            borderRadius: "16px",
            padding: "2.5rem",
            marginBottom: "1.5rem",
            display: "grid",
            gridTemplateColumns: "1fr auto",
            gap: "2rem",
            alignItems: "center",
            position: "relative",
            overflow: "hidden",
          }}
          className="card-hover featured-work"
        >
          {/* Top accent line */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "2px",
              background: "linear-gradient(90deg, #7C3AED, #5B4FE9, #A78BFA)",
            }}
          />

          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.6rem",
                marginBottom: "1.25rem",
                flexWrap: "wrap",
              }}
            >
              <span className="badge" style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem" }}>
                {categoryIcons[works[0].category]}
                {works[0].category}
              </span>
              {works[0].tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontSize: "0.68rem",
                    fontWeight: 500,
                    color: "var(--text-muted)",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.06)",
                    borderRadius: "4px",
                    padding: "0.18rem 0.5rem",
                    letterSpacing: "0.06em",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            <h3
              style={{
                fontSize: "1.4rem",
                fontWeight: 800,
                color: "var(--text-primary)",
                marginBottom: "0.75rem",
                letterSpacing: "-0.01em",
              }}
            >
              {works[0].title}
            </h3>

            <p
              style={{
                fontSize: "0.9rem",
                color: "var(--text-secondary)",
                lineHeight: 1.7,
                maxWidth: "600px",
              }}
            >
              {works[0].context}
            </p>
          </div>

          {/* Metric */}
          <div
            style={{
              textAlign: "center",
              background: "rgba(124,58,237,0.06)",
              border: "1px solid rgba(124,58,237,0.15)",
              borderRadius: "12px",
              padding: "1.75rem 2rem",
              minWidth: "130px",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                fontSize: "2.5rem",
                fontWeight: 800,
                background: "linear-gradient(135deg, #C4B5FD 0%, #7C3AED 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                lineHeight: 1,
                marginBottom: "0.35rem",
              }}
            >
              {works[0].metric}
            </div>
            <div
              style={{
                fontSize: "0.72rem",
                fontWeight: 600,
                letterSpacing: "0.1em",
                color: "var(--text-muted)",
                textTransform: "uppercase",
              }}
            >
              {works[0].metricLabel}
            </div>
          </div>
        </div>

        {/* Grid — remaining 4 */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "1.25rem",
          }}
          className="work-grid"
        >
          {works.slice(1).map((work) => (
            <div
              key={work.title}
              style={{
                background: "var(--bg-card)",
                border: "1px solid rgba(124,58,237,0.1)",
                borderRadius: "14px",
                padding: "1.75rem",
                position: "relative",
                overflow: "hidden",
              }}
              className="card-hover"
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: "1rem",
                }}
              >
                <span className="badge" style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem" }}>
                  {categoryIcons[work.category]}
                  {work.category}
                </span>
                <div
                  style={{
                    textAlign: "right",
                  }}
                >
                  <div
                    style={{
                      fontSize: "1.5rem",
                      fontWeight: 800,
                      background: "linear-gradient(135deg, #C4B5FD 0%, #7C3AED 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                      lineHeight: 1,
                    }}
                  >
                    {work.metric}
                  </div>
                  <div
                    style={{
                      fontSize: "0.65rem",
                      fontWeight: 600,
                      letterSpacing: "0.08em",
                      color: "var(--text-muted)",
                      textTransform: "uppercase",
                    }}
                  >
                    {work.metricLabel}
                  </div>
                </div>
              </div>

              <h3
                style={{
                  fontSize: "1.05rem",
                  fontWeight: 700,
                  color: "var(--text-primary)",
                  marginBottom: "0.6rem",
                  letterSpacing: "-0.01em",
                }}
              >
                {work.title}
              </h3>

              <p
                style={{
                  fontSize: "0.84rem",
                  color: "var(--text-secondary)",
                  lineHeight: 1.65,
                  marginBottom: "1.25rem",
                }}
              >
                {work.context}
              </p>

              <div
                style={{
                  borderTop: "1px solid rgba(124,58,237,0.08)",
                  paddingTop: "0.85rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  color: "var(--accent-purple-light)",
                }}
              >
                <TrendingUp size={13} />
                {work.result}
              </div>
            </div>
          ))}
        </div>

        {/* Screenshot Proof Gallery */}
        <div style={{ marginTop: "4rem" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              marginBottom: "1.75rem",
            }}
          >
            <div
              style={{
                width: "32px",
                height: "2px",
                background: "linear-gradient(90deg, #7C3AED, #A78BFA)",
                borderRadius: "2px",
              }}
            />
            <span
              style={{
                fontSize: "0.72rem",
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "var(--accent-purple-light)",
              }}
            >
              Screenshot Evidence
            </span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "1.25rem",
            }}
            className="proof-grid"
          >
            {[
              {
                src: "/proof-shiba-collab.jpg",
                label: "$SHIBA on SOL",
                role: "Collab Manager",
                desc: "Listed as Collab Manager for the Official Shiba Inu on Solana Telegram community.",
              },
              {
                src: "/proof-dogeious-tx.jpg",
                label: "Dogeious Token",
                role: "Community Coordination",
                desc: "On-chain Solana transaction proof during active token community coordination campaign.",
              },
              {
                src: "/proof-eternix-admin.jpg",
                label: "Eternix Community",
                role: "Admin",
                desc: "Serving as Admin for Eternix — a next-generation decentralized infrastructure project.",
              },
            ].map((proof) => (
              <div
                key={proof.label}
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid rgba(124,58,237,0.12)",
                  borderRadius: "14px",
                  overflow: "hidden",
                  position: "relative",
                }}
                className="card-hover"
              >
                {/* Image */}
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    aspectRatio: "9/14",
                    overflow: "hidden",
                    background: "#0d0d1a",
                  }}
                  className="proof-img-wrap"
                >
                  <Image
                    src={proof.src}
                    alt={proof.label}
                    fill
                    style={{ objectFit: "cover", objectPosition: "top" }}
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  {/* Role pill overlay */}
                  <div
                    style={{
                      position: "absolute",
                      top: "0.75rem",
                      left: "0.75rem",
                      background: "rgba(124,58,237,0.85)",
                      backdropFilter: "blur(6px)",
                      borderRadius: "6px",
                      padding: "0.25rem 0.65rem",
                      fontSize: "0.65rem",
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "#fff",
                    }}
                  >
                    {proof.role}
                  </div>
                </div>

                {/* Caption */}
                <div style={{ padding: "1rem 1.1rem 1.2rem" }}>
                  <h4
                    style={{
                      fontSize: "0.92rem",
                      fontWeight: 700,
                      color: "var(--text-primary)",
                      marginBottom: "0.35rem",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {proof.label}
                  </h4>
                  <p
                    style={{
                      fontSize: "0.78rem",
                      color: "var(--text-muted)",
                      lineHeight: 1.6,
                    }}
                  >
                    {proof.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div style={{ textAlign: "center", marginTop: "3.5rem" }}>
          <p style={{ color: "var(--text-muted)", fontSize: "0.875rem", marginBottom: "1rem" }}>
            Want to see how this could work for your project?
          </p>
          <a href="mailto:0xblaqq@gmail.com" className="btn-primary">
            Let&apos;s talk strategy
            <ExternalLink size={14} />
          </a>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .work-grid {
            grid-template-columns: 1fr !important;
          }
          .featured-work {
            grid-template-columns: 1fr !important;
          }
          .work-desc {
            text-align: left !important;
          }
          .proof-grid {
            grid-template-columns: 1fr !important;
          }
          .proof-img-wrap {
            aspect-ratio: 4/3 !important;
          }
        }
        @media (min-width: 769px) and (max-width: 1024px) {
          .proof-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </section>
  );
}
