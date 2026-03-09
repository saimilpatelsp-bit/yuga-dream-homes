import { CheckCircle } from "lucide-react";
import aboutImg from "@/assets/about-us.jpg";
import ScrollReveal from "@/components/ScrollReveal";
import OptimizedImage from "@/components/OptimizedImage";

const pillars = [
  "10+ years shaping premium real estate in Gujarat",
  "Trusted by homeowners & investors across Anand & Ahmedabad",
  "Transparent, data-driven guidance at every step",
  "From first apartments to high-yield commercial investments",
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
              <OptimizedImage
                src={aboutImg}
                alt="Yuga Realtors team office in Vallabh Vidhyanagar, Anand — trusted real estate consultants in Ahmedabad and Anand, Gujarat"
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
                  10+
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
                The Yuga Standard of Excellence
              </h2>
              <div className="orange-divider mb-8" />

              <p
                className="text-base leading-8 mb-10"
                style={{ color: "hsl(var(--muted-foreground))" }}
              >
                At Yuga Realtors, we believe a property is more than just a
                transaction—it's a milestone. Based in the heart of Anand and
                Ahmedabad &amp; Anand, Gujarat, we have spent over a decade bridging the gap
                between visionary developers and discerning homeowners. Whether
                you are looking for your first apartment or a high-yield
                commercial investment, our team provides transparent, data-driven
                guidance every step of the way.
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
