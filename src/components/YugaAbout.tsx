import { CheckCircle } from "lucide-react";
import aboutImg from "@/assets/about-us.jpg";
import ScrollReveal from "@/components/ScrollReveal";

const pillars = [
  "15+ years shaping premium real estate in India",
  "Exclusive access to off-market luxury listings",
  "Dedicated concierge service from search to keys",
  "Transparent pricing with no hidden commissions",
];

export default function YugaAbout() {
  return (
    <section id="about" className="py-28 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image column */}
          <ScrollReveal direction="left">
            <div className="relative">
              <div
                className="absolute -top-5 -left-5 w-full h-full rounded-none"
                style={{ border: "3px solid hsl(var(--orange))", zIndex: 0 }}
              />
              <img
                src={aboutImg}
                alt="Yuga Realtors office — The Yuga Legacy"
                className="relative z-10 w-full h-[520px] object-cover shadow-2xl"
              />
              {/* Floating badge */}
              <div
                className="absolute -bottom-8 -right-8 z-20 p-8 text-center shadow-xl"
                style={{ background: "hsl(var(--charcoal))", minWidth: "180px" }}
              >
                <div
                  className="font-display text-5xl font-bold"
                  style={{ color: "hsl(var(--orange))" }}
                >
                  15+
                </div>
                <div
                  className="text-xs tracking-[0.2em] uppercase mt-1"
                  style={{ color: "hsl(0 0% 80%)" }}
                >
                  Years of Legacy
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Text column */}
          <ScrollReveal direction="right" delay={0.15}>
            <div className="lg:pl-8">
              <p className="section-label mb-4">Who We Are</p>
              <h2
                className="display-heading text-4xl lg:text-5xl mb-4"
                style={{ color: "hsl(var(--charcoal))" }}
              >
                The Yuga Legacy
              </h2>
              <div className="orange-divider mb-8" />

              <p
                className="text-base leading-8 mb-6"
                style={{ color: "hsl(var(--muted-foreground))" }}
              >
                Founded in 2008, Yuga Realtors was born from a singular belief —
                that every client deserves a home that reflects who they truly
                are. We don't simply sell properties; we architect life's most
                defining chapter.
              </p>
              <p
                className="text-base leading-8 mb-10"
                style={{ color: "hsl(var(--muted-foreground))" }}
              >
                Our team of seasoned advisors combines deep market intelligence
                with a passion for design, delivering an experience that is
                seamless, personal, and exceptional at every step.
              </p>

              <ul className="space-y-4 mb-12">
                {pillars.map((item, i) => (
                  <ScrollReveal key={item} delay={0.1 * i}>
                    <li className="flex items-start gap-3">
                      <CheckCircle
                        size={18}
                        className="mt-0.5 shrink-0"
                        style={{ color: "hsl(var(--orange))" }}
                      />
                      <span
                        className="text-sm leading-relaxed"
                        style={{ color: "hsl(var(--charcoal))" }}
                      >
                        {item}
                      </span>
                    </li>
                  </ScrollReveal>
                ))}
              </ul>

              <button
                className="btn-primary"
                onClick={() =>
                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Work With Us
              </button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
