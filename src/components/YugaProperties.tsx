import { BedDouble, Bath, Maximize2, MapPin, ArrowRight } from "lucide-react";
import prop1 from "@/assets/property-1.jpg";
import prop2 from "@/assets/property-2.jpg";
import prop3 from "@/assets/property-3.jpg";

const properties = [
  {
    id: 1,
    image: prop1,
    price: "₹4.8 Cr",
    title: "Sky Penthouse",
    location: "Bandra West, Mumbai",
    beds: 4,
    baths: 4,
    sqft: "3,800",
    badge: "New Listing",
    badgeAccent: true,
  },
  {
    id: 2,
    image: prop2,
    price: "₹3.2 Cr",
    title: "Tropical Villa",
    location: "Whitefield, Bangalore",
    beds: 5,
    baths: 5,
    sqft: "5,200",
    badge: "Featured",
    badgeAccent: false,
  },
  {
    id: 3,
    image: prop3,
    price: "₹6.5 Cr",
    title: "Prestige Tower 32A",
    location: "Hitech City, Hyderabad",
    beds: 3,
    baths: 3,
    sqft: "2,950",
    badge: "Premium",
    badgeAccent: false,
  },
];

export default function YugaProperties() {
  return (
    <section id="properties" className="py-28 bg-cream">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="mb-16 text-center">
          <p className="section-label mb-4">Handpicked Residences</p>
          <h2
            className="display-heading text-4xl lg:text-5xl mb-5"
            style={{ color: "hsl(var(--charcoal))" }}
          >
            Featured Properties
          </h2>
          <div className="orange-divider mx-auto mb-6" />
          <p
            className="max-w-xl mx-auto text-base leading-relaxed"
            style={{ color: "hsl(var(--muted-foreground))" }}
          >
            Each property is meticulously selected to meet the highest standards
            of luxury, location, and lifestyle.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((prop) => (
            <article key={prop.id} className="property-card group">
              {/* Image */}
              <div className="relative overflow-hidden h-64">
                <img
                  src={prop.image}
                  alt={prop.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                  style={{ transform: "scale(1.02)" }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLImageElement).style.transform =
                      "scale(1.08)")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLImageElement).style.transform =
                      "scale(1.02)")
                  }
                />
                {/* Badge */}
                <span
                  className="absolute top-4 left-4 text-[10px] font-semibold tracking-[0.15em] uppercase px-3 py-1.5"
                  style={{
                    background: prop.badgeAccent
                      ? "hsl(var(--orange))"
                      : "hsl(var(--charcoal))",
                    color: "hsl(0 0% 100%)",
                  }}
                >
                  {prop.badge}
                </span>
                {/* Price tag */}
                <div
                  className="absolute bottom-4 right-4 px-4 py-2"
                  style={{
                    background: "hsl(0 0% 100%)",
                    color: "hsl(var(--charcoal))",
                  }}
                >
                  <span className="font-display text-xl font-bold">
                    {prop.price}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3
                  className="font-display text-xl font-semibold mb-2 transition-colors group-hover:text-orange"
                  style={{ color: "hsl(var(--charcoal))" }}
                >
                  {prop.title}
                </h3>
                <div
                  className="flex items-center gap-1.5 text-sm mb-5"
                  style={{ color: "hsl(var(--muted-foreground))" }}
                >
                  <MapPin size={13} style={{ color: "hsl(var(--orange))" }} />
                  {prop.location}
                </div>

                {/* Divider */}
                <div
                  className="border-t pt-5 flex items-center justify-between"
                  style={{ borderColor: "hsl(var(--border))" }}
                >
                  <div className="flex gap-5">
                    {[
                      { icon: BedDouble, val: prop.beds, label: "Beds" },
                      { icon: Bath, val: prop.baths, label: "Baths" },
                      { icon: Maximize2, val: prop.sqft, label: "Sqft" },
                    ].map(({ icon: Icon, val, label }) => (
                      <div key={label} className="flex items-center gap-1.5">
                        <Icon
                          size={14}
                          style={{ color: "hsl(var(--orange))" }}
                        />
                        <span
                          className="text-xs font-semibold"
                          style={{ color: "hsl(var(--charcoal))" }}
                        >
                          {val}
                        </span>
                        <span
                          className="text-[11px]"
                          style={{ color: "hsl(var(--muted-foreground))" }}
                        >
                          {label}
                        </span>
                      </div>
                    ))}
                  </div>
                  <button
                    className="flex items-center gap-1 text-xs font-semibold tracking-wide uppercase transition-colors"
                    style={{ color: "hsl(var(--orange))" }}
                    onMouseEnter={(e) =>
                      ((e.currentTarget as HTMLButtonElement).style.gap = "0.5rem")
                    }
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLButtonElement).style.gap = "0.25rem")
                    }
                  >
                    View <ArrowRight size={12} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 text-center">
          <button className="btn-outline">
            View All Properties
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </section>
  );
}
