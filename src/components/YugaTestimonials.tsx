import { useState, useEffect, useCallback } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Priya Mehta",
    role: "Homeowner, Worli",
    text: "Yuga Realtors turned what seemed impossible into effortless reality. From the first viewing to handing us the keys, every moment was curated with impeccable taste and professionalism.",
    rating: 5,
  },
  {
    name: "Arjun Kapoor",
    role: "Investor, Bandra",
    text: "Their market intelligence is unmatched. Yuga helped me identify an off-market luxury property that appreciated 40% in two years. Truly elite service.",
    rating: 5,
  },
  {
    name: "Sneha & Rohan Das",
    role: "First-time Buyers, Hyderabad",
    text: "As first-time buyers, we were nervous. The Yuga team guided us through every step — legal, financial, design — with patience and genuine care.",
    rating: 5,
  },
  {
    name: "Vikram Reddy",
    role: "NRI Client, Dubai",
    text: "Managing a property purchase from abroad is daunting, but Yuga made it seamless. Their virtual tours and dedicated concierge gave me complete confidence.",
    rating: 5,
  },
  {
    name: "Ananya Sharma",
    role: "Villa Owner, Bangalore",
    text: "The attention to detail is what sets Yuga apart. They didn't just find us a villa — they found us a lifestyle. Five stars isn't enough.",
    rating: 5,
  },
  {
    name: "Rajesh Iyer",
    role: "Commercial Investor, Mumbai",
    text: "I've worked with many brokerages, but Yuga's transparency and market knowledge put them in a league of their own. A true partner in wealth building.",
    rating: 5,
  },
];

export default function YugaTestimonials() {
  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const itemsToShow = typeof window !== "undefined" && window.innerWidth >= 1024 ? 3 : typeof window !== "undefined" && window.innerWidth >= 768 ? 2 : 1;
  const maxIndex = Math.max(0, testimonials.length - itemsToShow);

  const next = useCallback(() => {
    setCurrent((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(next, 4500);
    return () => clearInterval(timer);
  }, [isAutoPlaying, next]);

  return (
    <section className="py-28 overflow-hidden" style={{ background: "hsl(0 0% 6%)" }}>
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="section-label mb-4" style={{ color: "hsl(var(--orange))" }}>
            Testimonials
          </p>
          <h2
            className="display-heading text-4xl lg:text-5xl mb-4"
            style={{ color: "hsl(0 0% 95%)" }}
          >
            What Our Clients Say
          </h2>
          <div className="orange-divider mx-auto mb-6" />
          <p className="text-sm max-w-lg mx-auto" style={{ color: "hsl(0 0% 55%)" }}>
            Trusted by hundreds of families and investors across Ahmedabad &amp; Anand, Gujarat.
          </p>
        </div>

        {/* Carousel */}
        <div
          className="relative"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${current * (100 / itemsToShow)}%)`,
              }}
            >
              {testimonials.map((t, i) => (
                <div
                  key={i}
                  className="shrink-0 px-3"
                  style={{ width: `${100 / itemsToShow}%` }}
                >
                  <div
                    className="p-8 h-full flex flex-col relative"
                    style={{
                      background: "hsl(0 0% 10%)",
                      border: "1px solid hsl(0 0% 16%)",
                    }}
                  >
                    {/* Quote icon */}
                    <Quote
                      size={32}
                      className="absolute top-6 right-6 opacity-10"
                      style={{ color: "hsl(var(--orange))" }}
                    />

                    {/* Stars */}
                    <div className="flex gap-1 mb-6">
                      {Array.from({ length: t.rating }).map((_, si) => (
                        <Star
                          key={si}
                          size={14}
                          fill="hsl(var(--orange))"
                          style={{ color: "hsl(var(--orange))" }}
                        />
                      ))}
                    </div>

                    {/* Review text */}
                    <p
                      className="text-sm leading-7 flex-1 mb-8"
                      style={{ color: "hsl(0 0% 75%)" }}
                    >
                      "{t.text}"
                    </p>

                    {/* Author */}
                    <div className="flex items-center gap-4 pt-6" style={{ borderTop: "1px solid hsl(0 0% 16%)" }}>
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                        style={{
                          background: "hsl(var(--orange) / 0.15)",
                          color: "hsl(var(--orange))",
                        }}
                      >
                        {t.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-semibold" style={{ color: "hsl(0 0% 90%)" }}>
                          {t.name}
                        </p>
                        <p className="text-xs" style={{ color: "hsl(0 0% 50%)" }}>
                          {t.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation arrows */}
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-11 h-11 flex items-center justify-center transition-all duration-200 hidden md:flex"
            style={{
              background: "hsl(0 0% 14%)",
              color: "hsl(0 0% 70%)",
              border: "1px solid hsl(0 0% 20%)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "hsl(var(--orange))";
              e.currentTarget.style.color = "hsl(0 0% 100%)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "hsl(0 0% 14%)";
              e.currentTarget.style.color = "hsl(0 0% 70%)";
            }}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={next}
            aria-label="Next testimonial"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-11 h-11 flex items-center justify-center transition-all duration-200 hidden md:flex"
            style={{
              background: "hsl(0 0% 14%)",
              color: "hsl(0 0% 70%)",
              border: "1px solid hsl(0 0% 20%)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "hsl(var(--orange))";
              e.currentTarget.style.color = "hsl(0 0% 100%)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "hsl(0 0% 14%)";
              e.currentTarget.style.color = "hsl(0 0% 70%)";
            }}
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Dot indicators */}
        <div className="flex justify-center gap-2 mt-10">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              aria-label={`Go to slide ${i + 1}`}
              className="h-2 rounded-full transition-all duration-300 min-w-[8px]"
              style={{
                background: i === current ? "hsl(var(--orange))" : "hsl(0 0% 25%)",
                width: i === current ? "24px" : "8px",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
