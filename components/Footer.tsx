"use client";

import type { Profile } from "@/types/content";

interface FooterProps {
  profile: Profile;
}

export function Footer({ profile }: FooterProps) {
  const { name, social } = profile;

  return (
    <footer
      role="contentinfo"
      style={{
        borderTop: "1px solid var(--color-border)",
        paddingBlock: "2.25rem",
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          gap: "1.5rem",
          alignItems: "center",
        }}
      >
        {/* Left: name only */}
        <p
          style={{
            fontFamily: "var(--font-fraunces, Georgia, serif)",
            fontSize: "var(--text-subheading)",
            color: "var(--color-fg)",
            margin: 0,
          }}
        >
          {name}
        </p>

        {/* Right: social links */}
        <nav aria-label="Social links">
          <ul
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "1.5rem",
              listStyle: "none",
              padding: 0,
              margin: 0,
            }}
          >
            {social.github && (
              <li>
                <a
                  href={social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-draw mono"
                  style={{
                    color: "var(--color-fg-muted)",
                    fontSize: "var(--text-mono)",
                    letterSpacing: "0.06em",
                  }}
                  aria-label="GitHub"
                >
                  github
                </a>
              </li>
            )}
            {social.linkedin && (
              <li>
                <a
                  href={social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-draw mono"
                  style={{
                    color: "var(--color-fg-muted)",
                    fontSize: "var(--text-mono)",
                    letterSpacing: "0.06em",
                  }}
                  aria-label="LinkedIn"
                >
                  linkedin
                </a>
              </li>
            )}
            {social.email && (
              <li>
                <a
                  href={`mailto:${social.email}`}
                  className="underline-draw mono"
                  style={{
                    color: "var(--color-fg-muted)",
                    fontSize: "var(--text-mono)",
                    letterSpacing: "0.06em",
                  }}
                  aria-label="Email"
                >
                  email
                </a>
              </li>
            )}
            {social.phone && (
              <li>
                <a
                  href={`tel:+88${social.phone.replace(/\D/g, "")}`}
                  className="underline-draw mono"
                  style={{
                    color: "var(--color-fg-muted)",
                    fontSize: "var(--text-mono)",
                    letterSpacing: "0.06em",
                  }}
                  aria-label="Phone"
                >
                  {social.phone}
                </a>
              </li>
            )}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
