import { Instagram, Facebook, Linkedin, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Properties", href: "#properties" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
];

export default function YugaFooter() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer role="contentinfo" style={{ background: "hsl(0 0% 6%)" }} className="pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-12 border-b"
          style={{ borderColor: "hsl(0 0% 18%)" }}
        >
          {/* Brand */}
          <ScrollReveal>
            <div>
              <div className="mb-5">
                <span
                  className="font-display text-2xl font-bold"
                  style={{ color: "hsl(var(--orange))" }}
                >
                  YUGA
                </span>
                <span
                  className="text-xs font-medium tracking-[0.3em] uppercase block"
                  style={{ color: "hsl(0 0% 55%)" }}
                >
                  Realtors
                </span>
              </div>
              <p
                className="text-sm leading-7 mb-3 max-w-xs"
                style={{ color: "hsl(0 0% 55%)" }}
              >
                VeerKunj, Near Shanta Ba Park, Nana Bazaar, Vallabh Vidhyanagar. Anand. Gujarat. 388120
              </p>
              <p
                className="text-xs leading-6 mb-8 max-w-xs"
                style={{ color: "hsl(0 0% 45%)" }}
              >
                Follow our journey for the latest property updates in Ahmedabad &amp; Anand, Gujarat.
              </p>
              <div className="flex gap-4">
                {socials.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-11 h-11 flex items-center justify-center transition-all duration-200"
                    style={{
                      background: "hsl(0 0% 14%)",
                      color: "hsl(0 0% 65%)",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.background = "hsl(var(--orange))";
                      (e.currentTarget as HTMLAnchorElement).style.color = "hsl(0 0% 100%)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.background = "hsl(0 0% 14%)";
                      (e.currentTarget as HTMLAnchorElement).style.color = "hsl(0 0% 65%)";
                    }}
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Quick links */}
          <ScrollReveal delay={0.1}>
            <div>
              <h4
                className="text-xs font-semibold tracking-[0.25em] uppercase mb-6"
                style={{ color: "hsl(0 0% 45%)" }}
              >
                Quick Links
              </h4>
              <ul className="space-y-3">
                {quickLinks.map(({ label, href }) => (
                  <li key={label}>
                    <button
                      onClick={() => scrollTo(href)}
                      className="flex items-center gap-2 text-sm transition-colors group min-h-[44px]"
                      style={{ color: "hsl(0 0% 60%)" }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.color = "hsl(var(--orange))")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.color = "hsl(0 0% 60%)")
                      }
                    >
                      <ArrowRight
                        size={12}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                        style={{ color: "hsl(var(--orange))" }}
                      />
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          {/* Newsletter */}
          <ScrollReveal delay={0.2}>
            <div>
              <h4
                className="text-xs font-semibold tracking-[0.25em] uppercase mb-6"
                style={{ color: "hsl(0 0% 45%)" }}
              >
                Stay Updated
              </h4>
              <p className="text-sm mb-5" style={{ color: "hsl(0 0% 55%)" }}>
                Get exclusive listings and market insights in your inbox.
              </p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="flex-1 bg-charcoal-light border-0 border-b-2 px-4 py-3 text-sm outline-none"
                  style={{
                    background: "hsl(0 0% 12%)",
                    borderColor: "hsl(0 0% 28%)",
                    color: "hsl(0 0% 90%)",
                  }}
                  onFocus={(e) =>
                    (e.currentTarget.style.borderColor = "hsl(var(--orange))")
                  }
                  onBlur={(e) =>
                    (e.currentTarget.style.borderColor = "hsl(0 0% 28%)")
                  }
                />
                <button
                  className="px-4 py-3 transition-all"
                  style={{
                    background: "hsl(var(--orange))",
                    color: "hsl(0 0% 100%)",
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLButtonElement).style.background =
                      "hsl(var(--orange-light))")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLButtonElement).style.background =
                      "hsl(var(--orange))")
                  }
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs" style={{ color: "hsl(0 0% 35%)" }}>
            © {new Date().getFullYear()} Yuga Realtors. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Use", "RERA Registered"].map(
              (item) => (
                <span
                  key={item}
                  className="text-xs cursor-pointer transition-colors"
                  style={{ color: "hsl(0 0% 35%)" }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLSpanElement).style.color =
                      "hsl(var(--orange))")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLSpanElement).style.color =
                      "hsl(0 0% 35%)")
                  }
                >
                  {item}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
