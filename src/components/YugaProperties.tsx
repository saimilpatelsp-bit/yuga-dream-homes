import { useState, useMemo, lazy, Suspense } from "react";
import { BedDouble, Bath, Maximize2, MapPin, ArrowRight, Play, LayoutGrid, MessageCircle } from "lucide-react";
import prop1 from "@/assets/property-1.jpg";
import prop2 from "@/assets/property-2.jpg";
import prop3 from "@/assets/property-3.jpg";
import { type Property } from "@/components/PropertyModal";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import OptimizedImage from "@/components/OptimizedImage";

// Lazy-load the heavy modal component
const PropertyModal = lazy(() => import("@/components/PropertyModal"));

const allProperties: Property[] = [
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
    status: "Ready to Move",
    description:
      "A sky-high masterpiece in Bandra West, this 4-bedroom penthouse redefines luxury living. With panoramic Arabian Sea views, a private infinity pool, and bespoke interiors, Sky Penthouse is a rare find in Mumbai's most coveted neighbourhood.",
    amenities: ["Private Pool", "Sea View", "Concierge 24/7", "Smart Home", "Private Gym", "Valet Parking", "Wine Cellar", "Sun Deck"],
    yearBuilt: 2023,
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
    status: "Ready to Move",
    description:
      "Lush and serene, Tropical Villa is a five-bedroom estate surrounded by manicured gardens in Whitefield. Designed for families who value space and privacy, this residence seamlessly blends indoor living with outdoor grandeur.",
    amenities: ["Landscaped Garden", "Home Theatre", "Smart Home", "Private Gym", "Clubhouse Access", "EV Charging", "Solar Panels", "Rainwater Harvesting"],
    yearBuilt: 2021,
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
    status: "Under Construction",
    description:
      "A premium high-rise apartment in Hyderabad's technology hub. Prestige Tower 32A offers breathtaking city skyline views and access to world-class building amenities, perfectly positioned for the modern urban professional.",
    amenities: ["City View", "Concierge 24/7", "Smart Home", "Rooftop Pool", "Co-working Space", "Valet Parking", "Wine Cellar", "Fitness Studio"],
    yearBuilt: 2025,
  },
  {
    id: 4,
    image: prop1,
    price: "₹1.9 Cr",
    title: "Garden Retreat",
    location: "Jubilee Hills, Hyderabad",
    beds: 3,
    baths: 2,
    sqft: "2,200",
    badge: "Value Pick",
    badgeAccent: false,
    status: "Ready to Move",
    description:
      "A charming three-bedroom home tucked in a leafy pocket of Jubilee Hills. Garden Retreat offers a peaceful sanctuary without compromising on connectivity or lifestyle amenities.",
    amenities: ["Garden", "Modular Kitchen", "Power Backup", "Covered Parking", "Security", "Club Access"],
    yearBuilt: 2020,
  },
  {
    id: 5,
    image: prop2,
    price: "₹8.2 Cr",
    title: "Marina Crest",
    location: "Marine Lines, Mumbai",
    beds: 5,
    baths: 5,
    sqft: "6,100",
    badge: "Ultra Luxury",
    badgeAccent: true,
    status: "Under Construction",
    description:
      "Mumbai's most coveted new address. Marina Crest is an architectural marvel offering expansive sea-facing terraces, double-height living rooms, and butler service included.",
    amenities: ["Sea View", "Butler Service", "Private Lift", "Home Automation", "Spa & Sauna", "Infinity Pool", "Guest Suite", "Helipad Access"],
    yearBuilt: 2026,
  },
  {
    id: 6,
    image: prop3,
    price: "₹2.4 Cr",
    title: "Koramangala Studio",
    location: "Koramangala, Bangalore",
    beds: 2,
    baths: 2,
    sqft: "1,450",
    badge: "Sold",
    badgeAccent: false,
    status: "Sold",
    description:
      "A sleek 2-bedroom studio in the heart of Koramangala — Bangalore's trendiest neighbourhood. Ideal for young professionals seeking modern design and walkable urban living.",
    amenities: ["Rooftop Lounge", "Co-working Space", "EV Charging", "Concierge", "Gym", "Bicycle Storage"],
    yearBuilt: 2022,
  },
];
function getWhatsAppUrl(prop: Property) {
  const msg = encodeURIComponent(
    `Hi Yuga Realtors! I'm interested in "${prop.title}" at ${prop.location} (${prop.price}). Please share more details.`
  );
  return `https://wa.me/919737663396?text=${msg}`;
}

function getStatusColor(status: string) {
  switch (status) {
    case "Ready to Move":
      return "hsl(142 70% 45% / 0.9)";
    case "Under Construction":
      return "hsl(45 95% 45% / 0.9)";
    case "Sold":
      return "hsl(0 72% 51% / 0.9)";
    default:
      return "hsl(var(--muted-foreground))";
  }
}

export default function YugaProperties() {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const selectedIndex = selectedId
    ? allProperties.findIndex((p) => p.id === selectedId)
    : -1;
  const selectedProperty =
    selectedIndex >= 0 ? allProperties[selectedIndex] : null;

  return (
    <section id="properties" className="py-28 bg-cream">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="mb-12 text-center">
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

        {/* ── Property Grid ── */}
          <div className="grid gap-8" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))" }}>
            {allProperties.map((prop) => (
              <article
                key={prop.id}
                className="property-card group cursor-pointer transition-transform duration-300 hover:scale-[1.03]"
                onClick={() => setSelectedId(prop.id)}
              >
                {/* Image */}
                <div className="relative overflow-hidden h-64">
                  <OptimizedImage
                    src={prop.image}
                    alt={`${prop.title} — ${prop.beds}BHK ${prop.status} property in ${prop.location} by Yuga Realtors`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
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

                  {/* Status pill */}
                  <span
                    className="absolute top-4 right-4 text-[9px] font-semibold tracking-[0.12em] uppercase px-2.5 py-1 rounded-sm"
                    style={{
                      background: getStatusColor(prop.status),
                      color: "hsl(0 0% 100%)",
                    }}
                  >
                    {prop.status}
                  </span>

                  {/* Quick-action overlay */}
                  <div
                    className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: "hsl(0 0% 0% / 0.45)" }}
                  >
                    <button
                      onClick={(e) => { e.stopPropagation(); setSelectedId(prop.id); }}
                      className="flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-wide uppercase transition-all"
                      style={{ background: "hsl(var(--orange))", color: "hsl(0 0% 100%)" }}
                    >
                      <Play size={11} />
                      Virtual Tour
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); setSelectedId(prop.id); }}
                      className="flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-wide uppercase transition-all"
                      style={{
                        background: "hsl(0 0% 100%)",
                        color: "hsl(var(--charcoal))",
                      }}
                    >
                      <LayoutGrid size={11} />
                      Floor Plan
                    </button>
                  </div>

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
                    <div className="flex items-center gap-2">
                      {/* WhatsApp Inquiry */}
                      <a
                        href={getWhatsAppUrl(prop)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-1 px-2 py-1 rounded-sm text-[9px] font-semibold tracking-wide uppercase transition-all hover:brightness-110 whitespace-nowrap"
                        style={{ background: "hsl(142 70% 40%)", color: "hsl(0 0% 100%)" }}
                        title="Inquire on WhatsApp"
                      >
                        <MessageCircle size={10} />
                        Inquire
                      </a>
                      <button
                        onClick={(e) => { e.stopPropagation(); setSelectedId(prop.id); }}
                        className="flex items-center gap-1 text-xs font-semibold tracking-wide uppercase transition-all"
                        style={{ color: "hsl(var(--orange))" }}
                      >
                        View <ArrowRight size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

      </div>

      {/* Property Detail Dialog (Shadcn/Radix) */}
      <Dialog open={!!selectedProperty} onOpenChange={(open) => !open && setSelectedId(null)}>
        <DialogContent className="max-w-4xl max-h-[92vh] overflow-y-auto p-0 rounded-none border-0 gap-0">
          <DialogTitle className="sr-only">
            {selectedProperty?.title ?? "Property Details"}
          </DialogTitle>
          <DialogDescription className="sr-only">
            Detailed view of {selectedProperty?.title ?? "the selected property"}
          </DialogDescription>
          {selectedProperty && (
            <Suspense fallback={<div className="flex items-center justify-center py-20"><div className="w-8 h-8 border-2 rounded-full animate-spin" style={{ borderColor: "hsl(var(--border))", borderTopColor: "hsl(var(--orange))" }} /></div>}>
            <PropertyModal
              property={selectedProperty}
              onClose={() => setSelectedId(null)}
              onPrev={() =>
                setSelectedId(allProperties[selectedIndex - 1]?.id ?? selectedId)
              }
              onNext={() =>
                setSelectedId(allProperties[selectedIndex + 1]?.id ?? selectedId)
              }
              hasPrev={selectedIndex > 0}
              hasNext={selectedIndex < allProperties.length - 1}
            />
            </Suspense>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
