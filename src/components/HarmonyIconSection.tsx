import { useEffect } from "react";
import { CheckCircle, ArrowRight, MessageCircle } from "lucide-react";
import harmonyImg from "@/assets/harmony-icon.jpg";
import ScrollReveal from "@/components/ScrollReveal";
import OptimizedImage from "@/components/OptimizedImage";

const benefits = [
  "Unmatched Footfall: Situated in the bustling Thaltej area, ensuring your business stays in the spotlight.",
  "Immediate ROI: As a ready-to-move project, you can begin operations or start earning rental income immediately.",
  "Strategic Location: Nestled in Ahmedabad West's most desirable commercial hub, providing seamless connectivity to the city's main transit points.",
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Why is Harmony Icon a good commercial investment in Thaltej?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Harmony Icon is a top-tier commercial project in Thaltej, Ahmedabad West, offering maximum visibility, high footfall, and a range of budget-friendly options for investors.",
      },
    },
    {
      "@type": "Question",
      name: "What types of properties are available in Harmony Icon?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Harmony Icon Thaltej features diverse commercial properties, including retail spaces and office units, designed for high visibility and business growth.",
      },
    },
  ],
};

const listingSchema = {
  "@context": "https://schema.org",
  "@type": "RealEstateListing",
  name: "Harmony Icon — Premier Commercial Property in Thaltej, Ahmedabad",
  description:
    "Ready-to-move commercial spaces including retail outlets and corporate offices in Thaltej, Ahmedabad West.",
  url: "https://yugarealtors.com/#harmony-icon",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Thaltej, Ahmedabad",
    addressRegion: "Gujarat",
    addressCountry: "IN",
  },
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    priceCurrency: "INR",
  },
};

function getWhatsAppUrl() {
  const msg = encodeURIComponent(
    "Hi Yuga Realtors! I'm interested in Harmony Icon at Thaltej, Ahmedabad. Please share more details."
  );
  return `https://wa.me/919737663396?text=${msg}`;
}

export default function HarmonyIconSection() {
  useEffect(() => {
    const schemas = [faqSchema, listingSchema];
    const scripts: HTMLScriptElement[] = schemas.map((schema) => {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
      return script;
    });
    return () => scripts.forEach((s) => s.remove());
  }, []);

  return (
      <section
        id="harmony-icon"
        className="py-28"
        style={{ background: "hsl(var(--cream))" }}
      >
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Text column — LEFT (mirrored from About which has image on left) */}
            <ScrollReveal direction="left">
              <div className="lg:pr-8">
                <p className="section-label mb-4">Featured Investment</p>
                <h2
                  className="display-heading text-3xl lg:text-[2.5rem] leading-tight mb-4"
                  style={{ color: "hsl(var(--charcoal))" }}
                >
                  Invest in Harmony Icon, Thaltej: The Premier Commercial
                  Landmark of Ahmedabad West
                </h2>
                <div className="orange-divider mb-8" />

                <div
                  className="space-y-5 text-base leading-8 mb-8"
                  style={{ color: "hsl(var(--muted-foreground))" }}
                >
                  <p>
                    <strong style={{ color: "hsl(var(--charcoal))" }}>
                      The Opportunity:
                    </strong>{" "}
                    Searching for a high-yield real estate investment in
                    Ahmedabad West? Harmony Icon stands as a beacon of growth
                    and sophistication in the heart of Thaltej. This
                    ready-to-move commercial project is specifically engineered
                    for investors and business owners who demand maximum
                    visibility and a prestigious address.
                  </p>
                  <p>
                    <strong style={{ color: "hsl(var(--charcoal))" }}>
                      Why Choose Harmony Icon?
                    </strong>{" "}
                    Unlike standard commercial spaces, Harmony Icon offers a
                    versatile range of property options tailored to various
                    budget segments. Whether you are looking for a boutique
                    retail outlet or a sprawling corporate office, this project
                    ensures your business benefits from:
                  </p>
                </div>

                <ul className="space-y-4 mb-10">
                  {benefits.map((item, i) => (
                    <ScrollReveal key={i} delay={0.1 * i}>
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

                <p
                  className="text-base leading-8 mb-10"
                  style={{ color: "hsl(var(--muted-foreground))" }}
                >
                  <strong style={{ color: "hsl(var(--charcoal))" }}>
                    Secure Your Future with Yuga Realtors:
                  </strong>{" "}
                  At Yuga Realtors, we specialize in identifying properties that
                  offer both stability and exciting returns. Harmony Icon isn't
                  just a building; it's a strategic asset for your portfolio.
                </p>

                <div className="flex flex-wrap gap-4">
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary inline-flex items-center gap-2 min-h-[44px] px-6"
                  >
                    <MessageCircle size={16} />
                    Inquire Now
                  </a>
                  <button
                    className="inline-flex items-center gap-2 min-h-[44px] px-6 text-sm font-semibold tracking-wide uppercase transition-colors"
                    style={{ color: "hsl(var(--orange))" }}
                    onClick={() =>
                      document
                        .querySelector("#contact")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                  >
                    Contact Us <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </ScrollReveal>

            {/* Image column — RIGHT */}
            <ScrollReveal direction="right" delay={0.15}>
              <div className="relative">
                <div
                  className="absolute -top-5 -right-5 w-full h-full rounded-none"
                  style={{
                    border: "3px solid hsl(var(--orange))",
                    zIndex: 0,
                  }}
                />
                <OptimizedImage
                  src={harmonyImg}
                  alt="Grade A Office Space for Sale in Harmony Icon Thaltej Ahmedabad"
                  className="relative z-10 w-full h-[520px] object-cover shadow-2xl"
                />
                {/* Floating badge */}
                <div
                  className="absolute -bottom-8 -left-8 z-20 p-8 text-center shadow-xl"
                  style={{
                    background: "hsl(var(--charcoal))",
                    minWidth: "180px",
                  }}
                >
                  <div
                    className="font-display text-3xl font-bold"
                    style={{ color: "hsl(var(--orange))" }}
                  >
                    Ready
                  </div>
                  <div
                    className="text-xs tracking-[0.2em] uppercase mt-1"
                    style={{ color: "hsl(0 0% 80%)" }}
                  >
                    To Move In
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
