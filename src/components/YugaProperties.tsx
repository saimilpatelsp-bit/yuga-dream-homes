import { useState, lazy, Suspense } from "react";
import { BedDouble, Bath, Maximize2, MapPin, ArrowRight, MessageCircle } from "lucide-react";
import prop1 from "@/assets/harmony-icon.jpg";
import wttImg from "@/assets/world-trade-tower.jpg";
import prop2 from "@/assets/property-2.jpg";
import prop3 from "@/assets/property-3.jpg";
import aksharImg from "@/assets/akshar-square.jpg";
import privieraImg from "@/assets/zaveri-priviera.jpg";
import kpEpitomeImg from "@/assets/kp-epitome.png";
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
    title: "Harmony Icon",
    location: "Thaltej, Ahmedabad",
    beds: 4,
    baths: 4,
    sqft: "3,800",
    badge: "New Listing",
    badgeAccent: true,
    status: "Ready to Move",
    description:
      "The Opportunity: Searching for a high-yield real estate investment in Ahmedabad West? Harmony Icon stands as a beacon of growth and sophistication in the heart of Thaltej. This ready-to-move commercial project is specifically engineered for investors and business owners who demand maximum visibility and a prestigious address.\n\nWhy Choose Harmony Icon? Unlike standard commercial spaces, Harmony Icon offers a versatile range of property options tailored to various budget segments. Whether you are looking for a boutique retail outlet or a sprawling corporate office, this project ensures your business benefits from:\n\n• Unmatched Footfall: Situated in the bustling Thaltej area, ensuring your business stays in the spotlight.\n• Immediate ROI: As a ready-to-move project, you can begin operations or start earning rental income immediately.\n• Strategic Location: Nestled in Ahmedabad West's most desirable commercial hub, providing seamless connectivity to the city's main transit points.\n\nSecure Your Future with Yuga Realtors: At Yuga Realtors, we specialize in identifying properties that offer both stability and exciting returns. Harmony Icon isn't just a building; it's a strategic asset for your portfolio.",
    amenities: ["High Footfall Zone", "Ready to Move", "Retail Spaces", "Office Units", "Prime Visibility", "Strategic Location", "Budget-Friendly Options", "Prestigious Address"],
    yearBuilt: 2023,
  },
  {
    id: 2,
    image: prop2,
    price: "₹3.2 Cr",
    title: "Shilp Epitome",
    location: "Bodakdev, Ahmedabad",
    beds: 5,
    baths: 5,
    sqft: "5,200",
    badge: "Featured",
    badgeAccent: false,
    status: "Ready to Move",
    description:
      "The Investment Powerhouse: If you are aiming for stability and growth in the Ahmedabad West real estate market, Shilp Epitome in Bodakdev stands as a premier choice. This prestigious ready-to-move commercial project is designed for the modern investor who prioritizes luxury, location and long-term capital appreciation.\n\nWhy Shilp Epitome is a \"Smart Bet\" for Investors: Strategic property investment is about more than just square footage, it's about the quality of the tenant. Shilp Epitome offers Grade A office spaces that act as a magnet for top-tier corporate clients, ensuring:\n\n• Premium Rental Income: High-quality infrastructure attracts blue-chip companies willing to pay a premium for a Bodakdev address.\n• Immediate Revenue: As a fully completed, ready-to-occupy project, your investment starts working for you from Day 1.\n• Prime Commercial Hub: Located in the heart of Ahmedabad's most developed corporate corridor, offering unparalleled connectivity and status.\n\nExpert Guidance by Yuga Realtors: At Yuga Realtors, we don't just sell property; we build portfolios. We have identified Shilp Epitome as a \"most desirable\" commercial asset for those seeking exciting returns on investment within a structured budget.",
    amenities: ["Grade A Offices", "Premium Rental Yield", "Ready to Occupy", "Corporate Hub", "Prime Visibility", "Strategic Location", "Blue-chip Tenants", "Prestigious Address"],
    yearBuilt: 2023,
  },
  {
    id: 3,
    image: wttImg,
    price: "₹6.5 Cr",
    title: "World Trade Tower",
    location: "Makarba, Ahmedabad",
    beds: 3,
    baths: 3,
    sqft: "2,950",
    badge: "Premium",
    badgeAccent: false,
    status: "Ready to Move",
    description:
      "The Ultimate Business Address: For investors seeking a high-status commercial property on SG Highway, the World Trade Tower (WTT) offers an unparalleled opportunity. Strategically located in Prahlad Nagar, the most vibrant business district of Ahmedabad West, this iconic twin-tower development is designed for maximum corporate impact and high-velocity growth.\n\nScale, Visibility, and Success: World Trade Tower isn't just an office building; it's a 1.6-acre commercial ecosystem. With two massive towers housing 387 premium units, this project offers a variety of configurations to suit every budget—from ambitious startups to global corporations.\n\nWhy World Trade Tower is the Smart Choice:\n\n• Iconic Twin-Tower Design: A landmark project that provides your business with instant brand recognition.\n• Superior Footfall: Located in the heart of Prahlad Nagar, ensuring your retail or office space benefits from the highest traffic in Ahmedabad West.\n• Ready-to-Move Efficiency: Eliminate the wait—start your operations or begin collecting high-yield rental returns immediately.\n• Massive Infrastructure: Spread over 1.6 acres with ample parking and modern amenities, catering to the needs of modern enterprises.\n\nYour Investment Partner in Anand: At Yuga Realtors, we understand the Ahmedabad market better than anyone. Let us help you secure a unit in World Trade Tower, where vast dimensions meet world-class investment potential.",
    amenities: ["Twin-Tower Design", "387 Premium Units", "1.6 Acre Campus", "Ready to Move", "Ample Parking", "Modern Amenities", "Prime SG Highway", "High Footfall Zone"],
    yearBuilt: 2023,
  },
  {
    id: 4,
    image: aksharImg,
    price: "₹2.5 Cr",
    title: "Akshar Square",
    location: "Bodakdev, Ahmedabad",
    beds: 3,
    baths: 3,
    sqft: "2,800",
    badge: "Hot Deal",
    badgeAccent: true,
    status: "Under Construction",
    description:
      "The Future of Business in Ahmedabad West: Position your investment at the forefront of growth with Akshar Square, the most anticipated under-construction commercial landmark in Bodakdev. Offering a strategic blend of high-street showrooms and elite office spaces, this project is meticulously designed for investors who want to enter the market at a competitive price point while securing long-term capital gains.\n\nCustomizable Spaces for Global Standards: Whether you are looking for a massive retail flagship or a boutique corporate headquarters, Akshar Square provides the ultimate flexibility:\n\n• Bare Shell Showrooms: Design your brand's presence from the ground up with spaces offering maximum frontage and heavy pedestrian traffic.\n• Grade A Office Units: Attract prestigious corporate tenants with high-quality infrastructure, ensuring sustainable and premium rental yields.\n• Strategic Bodakdev Location: Situated in Ahmedabad West's most affluent commercial pocket, guaranteeing your business unparalleled connectivity and status.\n\nInvest Early with Yuga Realtors: Akshar Square is currently the most desirable commercial project for those seeking exciting returns on investment within a flexible budget. As an under-construction project, it offers the perfect window for smart investors to secure a \"Bare Shell\" unit before prices peak.",
    amenities: ["Bare Shell Showrooms", "Grade A Offices", "High-Street Frontage", "Under Construction", "Flexible Budget", "Premium Rental Yield", "Strategic Location", "Prestigious Address"],
    yearBuilt: 2026,
  },
  {
    id: 5,
    image: privieraImg,
    price: "₹3.5 Cr",
    title: "Zaveri Priviera",
    location: "Nehru Nagar, Ahmedabad",
    beds: 4,
    baths: 4,
    sqft: "4,500",
    badge: "Premium",
    badgeAccent: true,
    status: "Ready to Move",
    description:
      "The Ultimate Strategic Location: Searching for a commercial landmark that guarantees eyes on your brand? Zaveri Priviera in Nehrunagar is the answer. Situated directly on the iconic 132 Ft Ring Road, this ready-to-move single-tower development offers the most coveted business address in Ahmedabad West for those who value connectivity and constant footfall.\n\nArchitectural Excellence & Versatility: Zaveri Priviera is designed to accommodate the diverse needs of Ahmedabad's growing business community. Whether you are launching a retail flagship or a corporate headquarters, this project offers:\n\n• Maximum Visibility: A high-impact frontage on one of the city's busiest arterial roads.\n• Flexible Configurations: Numerous floor plans and layouts tailored to fit various business scales and investment budgets.\n• Vast Dimensions: A sophisticated single-tower design that maximizes space utility and professional aesthetics.\n\nA High-Yield Opportunity with Yuga Realtors: Nehrunagar is a proven hub for commercial success. At Yuga Realtors, we recommend Zaveri Priviera for investors looking for exciting returns on investment through high-occupancy potential and immediate rental income. Secure your spot in Ahmedabad West's most desirable commercial tower today.",
    amenities: ["132 Ft Ring Road", "Maximum Visibility", "Flexible Layouts", "Ready to Move", "Single Tower", "High Footfall", "Retail Spaces", "Corporate Offices"],
    yearBuilt: 2024,
  },
  {
    id: 6,
    image: kpEpitomeImg,
    price: "₹5.5 Cr",
    title: "KP Epitome",
    location: "Makarba, Ahmedabad",
    beds: 3,
    baths: 3,
    sqft: "3,520",
    badge: "Premium",
    badgeAccent: true,
    status: "Ready to Move",
    description:
      "The Pinnacle of Prahlad Nagar Real Estate: If you are searching for a high-performance property investment in Ahmedabad West, KP Epitome offers the perfect blend of scale and strategic location. Nestled in the premium Prahlad Nagar belt just off the SG Highway, this ready-to-move commercial masterpiece is designed for businesses that demand a prestigious presence and investors who seek long-term stability.\n\nUnrivaled Scale and Versatility: KP Epitome stands out with its massive 3.52-acre campus, making it one of the most spacious commercial developments in the region. With its iconic 3-tower architecture, the project offers a diverse range of configurations to fit your specific investment goals:\n\n• Strategic Visibility: Prime positioning ensures high footfall and maximum brand exposure for retail and corporate offices alike.\n• Diverse Configurations: Whether you need a boutique office or a large-scale corporate floor, the vast dimensions of these three towers cater to all budget ranges.\n• Ready-to-Move Advantage: Skip the construction delays and start generating rental income or scale your business operations immediately.\n\nPartner with Yuga Realtors: At Yuga Realtors, we identify assets that offer exciting returns on investment. KP Epitome represents the \"gold standard\" of commercial real estate in Ahmedabad West. Let our 10+ years of expertise guide you to the right unit in this desirable landmark.",
    amenities: ["3-Tower Design", "3.52 Acre Campus", "Ready to Move", "Strategic Visibility", "Diverse Configurations", "Premium Rental Yield", "Prime SG Highway", "Corporate Hub"],
    yearBuilt: 2024,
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
                    alt={
                      prop.title === "Shilp Epitome"
                        ? "Grade A Office Space for Sale in Shilp Epitome Bodakdev Ahmedabad"
                        : prop.title === "Harmony Icon"
                        ? "Grade A Office Space for Sale in Harmony Icon Thaltej Ahmedabad"
                        : prop.title === "World Trade Tower"
                        ? "World Trade Tower Prahlad Nagar SG Highway Commercial Office Space Ahmedabad West"
                        : prop.title === "Akshar Square"
                        ? "Akshar Square Bodakdev Commercial Showroom and Office Space Ahmedabad West"
                        : prop.title === "Zaveri Priviera"
                        ? "Zaveri Priviera Nehrunagar 132 Ft Ring Road Commercial Office and Retail Space Ahmedabad West"
                        : prop.title === "KP Epitome"
                        ? "KP Epitome Prahlad Nagar SG Highway 3-Tower Commercial Project Office Space Ahmedabad West"
                        : `${prop.title} — ${prop.beds}BHK ${prop.status} property in ${prop.location} by Yuga Realtors`
                    }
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
