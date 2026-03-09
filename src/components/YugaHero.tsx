import { ArrowRight, ChevronDown } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

export default function YugaHero() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image — eager load for LCP */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Luxury real estate properties by Yuga Realtors in Ahmedabad and Anand, Gujarat"
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-cover"
        />
      </div>
      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{ background: "var(--gradient-hero)" }}
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="animate-fade-in">
         <p className="section-label mb-6" style={{ color: "hsl(var(--orange-light))" }}>
            Luxury Real Estate · Anand & Ahmedabad
          </p>
        </div>

        <h1
          className="display-heading animate-fade-up mx-auto max-w-4xl mb-8"
          style={{
            fontSize: "clamp(2.25rem, 6vw + 0.5rem, 6rem)",
            color: "hsl(0 0% 100%)",
            animationDelay: "0.2s",
            opacity: 0,
          }}
        >
          Crafting{" "}
          <span style={{ color: "hsl(var(--orange))" }}>Legacies</span>
          , One Home at a Time.
        </h1>

        <p
          className="animate-fade-up mx-auto max-w-2xl leading-relaxed mb-12"
          style={{
            fontSize: "clamp(0.875rem, 1.5vw + 0.25rem, 1.125rem)",
            color: "hsl(0 0% 85%)",
            animationDelay: "0.4s",
            opacity: 0,
            fontFamily: "var(--font-body)",
          }}
        >
          Experience the pinnacle of real estate in Anand & Ahmedabad. From
          luxury villas to strategic commercial spaces, Yuga Realtors brings
          10+ years of local expertise to help you invest in your future.
        </p>

        <div
          className="animate-fade-up flex flex-col sm:flex-row gap-4 justify-center items-center"
          style={{ animationDelay: "0.6s", opacity: 0 }}
        >
          <button
            className="btn-primary"
            onClick={() => scrollTo("#properties")}
          >
            Explore Properties
            <ArrowRight size={16} />
          </button>
          <button
            className="btn-outline"
            onClick={() => scrollTo("#about")}
            style={{ borderColor: "hsl(0 0% 80%)", color: "hsl(0 0% 95%)" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "hsl(0 0% 80% / 0.2)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "transparent";
            }}
          >
            Schedule a Consultation
          </button>
        </div>

        {/* Stats bar */}
        <div
          className="animate-fade-up mt-20 grid grid-cols-3 gap-4 sm:gap-8 max-w-lg mx-auto border-t pt-10"
          style={{
            borderColor: "hsl(0 0% 100% / 0.2)",
            animationDelay: "0.8s",
            opacity: 0,
          }}
        >
          {[
            { value: "500+", label: "Properties Sold" },
            { value: "15+", label: "Years of Trust" },
            { value: "98%", label: "Client Satisfaction" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                className="font-display font-bold"
                style={{ color: "hsl(var(--orange))", fontSize: "clamp(1.5rem, 3vw, 2rem)" }}
              >
                {stat.value}
              </div>
              <div className="text-[10px] sm:text-xs tracking-widest uppercase mt-1" style={{ color: "hsl(0 0% 70%)" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => scrollTo("#properties")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce w-11 h-11 flex items-center justify-center"
        aria-label="Scroll down"
        style={{ color: "hsl(var(--orange))" }}
      >
        <ChevronDown size={32} />
      </button>
    </section>
  );
}
