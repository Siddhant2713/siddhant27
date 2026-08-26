import { ContactButton } from "@/components/ui/ContactButton";
import { FramedCard } from "@/components/ui/Primitives";
import { ShaderBackdrop } from "@/components/ui/ShaderBackdrop";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import type { SiteSettings } from "@/lib/types";

// The contact card that closes most pages: the shader at a tighter scale under
// a radial ellipse mask at 45% opacity, headline + lead on the left, a plain
// panel of social links on the right.
const MASK =
  "radial-gradient(ellipse 90% 110% at 50% 50%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 40%, rgba(0,0,0,0.7) 70%, rgba(0,0,0,0.4) 90%, rgba(0,0,0,0.15) 100%)";

export function ContactCard({
  settings,
  title = "Let's connect",
  lead,
  action,
  children,
}: {
  settings: SiteSettings | null;
  title?: string;
  lead?: string;
  action?: { label: string; href: string };
  children?: React.ReactNode;
}) {
  const socials = settings?.socials ?? {};
  const email = settings?.email;

  return (
    <FramedCard>
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.45,
          maskImage: MASK,
          WebkitMaskImage: MASK,
        }}
      >
        <ShaderBackdrop grayscale brightness={3} iterations={14} scale={3} />
      </div>

      <div className="relative grid items-stretch gap-6 p-6 md:[grid-template-columns:1.2fr_1fr]">
        <div className="flex flex-col gap-5">
          <h2
            className="m-0 font-serif font-medium"
            style={{
              fontSize: "clamp(2rem, 5vw, var(--text-display-md))",
              lineHeight: "var(--leading-tight)",
            }}
          >
            {title}
          </h2>
          {lead && (
            <p
              className="mb-6 mt-0 max-w-[29ch] text-fg-65"
              style={{
                fontSize: "var(--text-lead)",
                lineHeight: "var(--leading-normal)",
              }}
            >
              {lead}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-3">
            {email && <ContactButton email={email} />}
            {action && (
              <Button href={action.href} variant="secondary">
                {action.label}
                <span className="arr">
                  <Icon name="arrowRight" size={16} />
                </span>
              </Button>
            )}
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-6 rounded-[18px] border border-hairline bg-page p-8">
          {children ?? (
            <div className="flex items-center gap-3 opacity-75">
              {email && (
                <a
                  href={`mailto:${email}`}
                  className="icobtn focus-ring"
                  aria-label="Email"
                >
                  <Icon name="mail" size={16} strokeWidth={2.5} />
                </a>
              )}
              {socials.linkedin && (
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icobtn focus-ring"
                  aria-label="LinkedIn"
                >
                  <Icon name="linkedin" size={14} />
                </a>
              )}
              {socials.x && (
                <a
                  href={socials.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icobtn focus-ring"
                  aria-label="X"
                >
                  <Icon name="xBrand" size={14} />
                </a>
              )}
              {socials.github && (
                <a
                  href={socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icobtn focus-ring"
                  aria-label="GitHub"
                >
                  <Icon name="github" size={16} strokeWidth={2.5} />
                </a>
              )}
            </div>
          )}
          <div className="flex flex-col items-center gap-1 text-center">
            <p className="m-0 text-fg-70" style={{ fontSize: "var(--text-xs)" }}>
              {settings?.status_line ?? "Open to remote"}
            </p>
            <p className="m-0 text-fg-45" style={{ fontSize: "var(--text-2xs)" }}>
              {new Date().getFullYear()} &copy; {settings?.site_name ?? "Siddhant"}
            </p>
          </div>
        </div>
      </div>
    </FramedCard>
  );
}
