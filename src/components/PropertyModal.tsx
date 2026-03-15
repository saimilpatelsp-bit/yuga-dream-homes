import { X, MapPin, BedDouble, Bath, Maximize2, Play, LayoutGrid, ChevronLeft, ChevronRight, ExternalLink, Home } from "lucide-react";
import { useState } from "react";

export interface Property {
  id: number;
  image: string;
  price: string;
  title: string;
  location: string;
  beds: number;
  baths: number;
  sqft: string;
  badge: string;
  badgeAccent: boolean;
  status: string;
  description?: string;
  floorPlanUrl?: string;
  virtualTourUrl?: string;
  gallery?: string[];
  amenities?: string[];
  yearBuilt?: number;
  parking?: number;
}

interface PropertyModalProps {
  property: Property | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  hasPrev?: boolean;
  hasNext?: boolean;
}

type ActiveTab = "overview" | "tour" | "floorplan";

export default function PropertyModal({
  property,
  onClose,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}: PropertyModalProps) {
  const [activeTab, setActiveTab] = useState<ActiveTab>("overview");

  if (!property) return null;

  const tabs: { key: ActiveTab; label: string; icon: React.ReactNode }[] = [
    { key: "overview", label: "Overview", icon: <Home size={14} /> },
    { key: "tour", label: "Virtual Tour", icon: <Play size={14} /> },
    { key: "floorplan", label: "3D Floor Plan", icon: <LayoutGrid size={14} /> },
  ];

  return (
      <div className="relative w-full flex flex-col">
        {/* ── Header Image ── */}
        <div className="relative h-72 flex-shrink-0 overflow-hidden">
          <img
            src={property.image}
            alt={
              property.title === "Shilp Epitome"
                ? "Grade A Office Space for Sale in Shilp Epitome Bodakdev Ahmedabad"
                : property.title === "Harmony Icon"
                ? "Grade A Office Space for Sale in Harmony Icon Thaltej Ahmedabad"
                : property.title === "World Trade Tower"
                ? "World Trade Tower Prahlad Nagar SG Highway Commercial Office Space Ahmedabad West"
                : property.title === "Akshar Square"
                ? "Akshar Square Bodakdev Commercial Showroom and Office Space Ahmedabad West"
                : property.title === "Zaveri Priviera"
                ? "Zaveri Priviera Nehrunagar 132 Ft Ring Road Commercial Office and Retail Space Ahmedabad West"
                : property.title === "KP Epitome"
                ? "KP Epitome Prahlad Nagar SG Highway 3-Tower Commercial Project Office Space Ahmedabad West"
                : `${property.title} — luxury ${property.beds}BHK property in ${property.location} by Yuga Realtors`
            }
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(to top, hsl(0 0% 0% / 0.7) 0%, transparent 60%)" }}
          />

          {/* Badge */}
          <span
            className="absolute top-5 left-5 text-[10px] font-semibold tracking-[0.15em] uppercase px-3 py-1.5"
            style={{
              background: property.badgeAccent ? "hsl(var(--orange))" : "hsl(var(--charcoal))",
              color: "hsl(0 0% 100%)",
            }}
          >
            {property.badge}
          </span>

          {/* Status pill */}
          <span
            className="absolute top-5 right-14 text-[10px] font-semibold tracking-[0.12em] uppercase px-3 py-1.5"
            style={{
              background:
                property.status === "Available"
                  ? "hsl(142 70% 45% / 0.9)"
                  : property.status === "Sold"
                  ? "hsl(0 72% 51% / 0.9)"
                  : "hsl(45 95% 55% / 0.9)",
              color: "hsl(0 0% 100%)",
            }}
          >
            {property.status}
          </span>

          {/* Price overlay */}
          <div className="absolute bottom-5 left-5">
            <div className="font-display text-3xl font-bold" style={{ color: "hsl(0 0% 100%)" }}>
              {property.price}
            </div>
          </div>

          {/* Close button removed — handled by Shadcn DialogContent */}

          {/* Prev / Next nav */}
          {hasPrev && (
            <button
              onClick={onPrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center transition-all"
              style={{ background: "hsl(0 0% 0% / 0.45)", color: "hsl(0 0% 100%)" }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLButtonElement).style.background = "hsl(var(--orange))")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLButtonElement).style.background = "hsl(0 0% 0% / 0.45)")
              }
            >
              <ChevronLeft size={18} />
            </button>
          )}
          {hasNext && (
            <button
              onClick={onNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center transition-all"
              style={{ background: "hsl(0 0% 0% / 0.45)", color: "hsl(0 0% 100%)" }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLButtonElement).style.background = "hsl(var(--orange))")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLButtonElement).style.background = "hsl(0 0% 0% / 0.45)")
              }
            >
              <ChevronRight size={18} />
            </button>
          )}
        </div>

        {/* ── Tabs ── */}
        <div
          className="flex border-b"
          style={{ borderColor: "hsl(var(--border))" }}
        >
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className="flex items-center gap-2 px-6 py-4 text-xs font-semibold tracking-widest uppercase transition-all relative"
              style={{
                color:
                  activeTab === tab.key
                    ? "hsl(var(--orange))"
                    : "hsl(var(--muted-foreground))",
                borderBottom:
                  activeTab === tab.key
                    ? "2px solid hsl(var(--orange))"
                    : "2px solid transparent",
                marginBottom: "-1px",
              }}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* ── Tab Content ── */}
        <div className="p-8 flex-1">
          {/* Overview */}
          {activeTab === "overview" && (
            <div className="space-y-8">
              <div>
                <h2
                  className="font-display text-2xl font-bold mb-2"
                  style={{ color: "hsl(var(--charcoal))" }}
                >
                  {property.title === "Harmony Icon"
                    ? "Invest in Harmony Icon, Thaltej: The Premier Commercial Landmark of Ahmedabad West"
                    : property.title === "Shilp Epitome"
                    ? "Secure High-Yield Returns with Grade A Office Spaces at Shilp Epitome, Bodakdev"
                    : property.title === "World Trade Tower"
                    ? "Invest in a Global Landmark: World Trade Tower, Prahlad Nagar – SG Highway"
                    : property.title === "Akshar Square"
                    ? "Prime Investment at Akshar Square, Bodakdev: High-Visibility Showrooms & Grade A Offices"
                    : property.title === "Zaveri Priviera"
                    ? "Elevate Your Business at Zaveri Priviera: Premium Commercial Spaces on 132 Ft Ring Road"
                    : property.title === "KP Epitome"
                    ? "Invest in Grandeur: KP Epitome, Prahlad Nagar – The Ultimate 3-Tower Commercial Landmark"
                    : property.title}
                </h2>
                <div
                  className="flex items-center gap-1.5 text-sm mb-5"
                  style={{ color: "hsl(var(--muted-foreground))" }}
                >
                  <MapPin size={13} style={{ color: "hsl(var(--orange))" }} />
                  {property.location}
                </div>
                <div className="text-sm leading-7 whitespace-pre-line" style={{ color: "hsl(var(--muted-foreground))" }}>
                  {property.description ||
                    `${property.title} is an exclusive residence nestled in the heart of ${property.location}. This meticulously designed property offers an unparalleled living experience, combining contemporary architecture with timeless elegance.`}
                </div>
              </div>

              {/* Key stats */}
              <div
                className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-b py-6"
                style={{ borderColor: "hsl(var(--border))" }}
              >
                {[
                  { icon: BedDouble, label: "Bedrooms", value: property.beds },
                  { icon: Bath, label: "Bathrooms", value: property.baths },
                  { icon: Maximize2, label: "Built-up Area", value: `${property.sqft} sqft` },
                  { icon: Home, label: "Year Built", value: property.yearBuilt || "2022" },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="text-center">
                    <Icon size={20} className="mx-auto mb-2" style={{ color: "hsl(var(--orange))" }} />
                    <div
                      className="font-display text-lg font-bold"
                      style={{ color: "hsl(var(--charcoal))" }}
                    >
                      {value}
                    </div>
                    <div className="text-[11px] tracking-wide uppercase" style={{ color: "hsl(var(--muted-foreground))" }}>
                      {label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Amenities */}
              <div>
                <h3
                  className="text-xs font-semibold tracking-[0.2em] uppercase mb-4"
                  style={{ color: "hsl(var(--charcoal))" }}
                >
                  Premium Amenities
                </h3>
                <div className="flex flex-wrap gap-2">
                  {(
                    property.amenities || [
                      "Private Pool",
                      "Rooftop Garden",
                      "Concierge 24/7",
                      "Smart Home",
                      "Private Gym",
                      "Valet Parking",
                      "Wine Cellar",
                      "Home Theatre",
                    ]
                  ).map((amenity) => (
                    <span
                      key={amenity}
                      className="text-xs px-3 py-1.5 font-medium"
                      style={{
                        background: "hsl(var(--orange) / 0.1)",
                        color: "hsl(var(--orange))",
                      }}
                    >
                      {amenity}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <button
                  className="btn-primary flex-1 justify-center"
                  onClick={() => {
                    onClose();
                    setTimeout(() => {
                      document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                    }, 200);
                  }}
                >
                  Schedule a Visit
                </button>
                <button
                  className="btn-outline flex-1 justify-center"
                  onClick={() => setActiveTab("tour")}
                >
                  <Play size={14} />
                  Virtual Tour
                </button>
              </div>
            </div>
          )}

          {/* Virtual Tour */}
          {activeTab === "tour" && (
            <div className="space-y-6">
              <div>
                <h3
                  className="font-display text-xl font-bold mb-2"
                  style={{ color: "hsl(var(--charcoal))" }}
                >
                  360° Virtual Tour
                </h3>
                <p className="text-sm" style={{ color: "hsl(var(--muted-foreground))" }}>
                  Explore every corner of {property.title} from the comfort of your home.
                </p>
              </div>

              {/* Tour embed placeholder */}
              <div
                className="relative overflow-hidden"
                style={{ paddingBottom: "56.25%", background: "hsl(var(--charcoal))" }}
              >
                {property.virtualTourUrl ? (
                  <iframe
                    src={property.virtualTourUrl}
                    className="absolute inset-0 w-full h-full"
                    allowFullScreen
                    title={`Virtual tour of ${property.title}`}
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                    {/* Simulated 360 viewer */}
                    <div
                      className="w-20 h-20 rounded-full flex items-center justify-center"
                      style={{ background: "hsl(var(--orange) / 0.2)", border: "2px solid hsl(var(--orange))" }}
                    >
                      <Play size={32} style={{ color: "hsl(var(--orange))" }} />
                    </div>
                    <p className="font-display text-lg font-semibold" style={{ color: "hsl(0 0% 90%)" }}>
                      Interactive 360° Tour
                    </p>
                    <p className="text-sm text-center max-w-xs" style={{ color: "hsl(0 0% 60%)" }}>
                      Drag to explore · Pinch to zoom · Click hotspots to navigate rooms
                    </p>

                    {/* Simulated room hotspots */}
                    <div className="flex flex-wrap gap-3 mt-2">
                      {["Living Room", "Master Suite", "Kitchen", "Terrace"].map((room) => (
                        <button
                          key={room}
                          className="text-xs font-semibold px-4 py-2 transition-all"
                          style={{
                            background: "hsl(var(--orange) / 0.15)",
                            color: "hsl(var(--orange))",
                            border: "1px solid hsl(var(--orange) / 0.4)",
                          }}
                          onMouseEnter={(e) => {
                            (e.currentTarget as HTMLButtonElement).style.background = "hsl(var(--orange))";
                            (e.currentTarget as HTMLButtonElement).style.color = "hsl(0 0% 100%)";
                          }}
                          onMouseLeave={(e) => {
                            (e.currentTarget as HTMLButtonElement).style.background = "hsl(var(--orange) / 0.15)";
                            (e.currentTarget as HTMLButtonElement).style.color = "hsl(var(--orange))";
                          }}
                        >
                          {room}
                        </button>
                      ))}
                    </div>

                    <a
                      href="#"
                      className="flex items-center gap-2 text-xs tracking-widest uppercase font-semibold mt-2"
                      style={{ color: "hsl(var(--orange))" }}
                    >
                      <ExternalLink size={12} />
                      Open Full Tour in New Tab
                    </a>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-3 gap-3">
                {["Living Area", "Bedroom", "Terrace"].map((room, i) => (
                  <button
                    key={room}
                    className="relative overflow-hidden group"
                    style={{ aspectRatio: "4/3" }}
                  >
                    <img
                      src={property.image}
                      alt={`${room} view of ${property.title} by Yuga Realtors`}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110 brightness-75"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-[10px] font-semibold tracking-widest uppercase" style={{ color: "hsl(0 0% 100%)" }}>
                        {room}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 3D Floor Plan */}
          {activeTab === "floorplan" && (
            <div className="space-y-6">
              <div className="flex items-start justify-between">
                <div>
                  <h3
                    className="font-display text-xl font-bold mb-2"
                    style={{ color: "hsl(var(--charcoal))" }}
                  >
                    3D Floor Plan
                  </h3>
                  <p className="text-sm" style={{ color: "hsl(var(--muted-foreground))" }}>
                    Visualize the complete layout and flow of the residence.
                  </p>
                </div>
              </div>

              {/* Floor plan visual */}
              <div
                className="relative w-full overflow-hidden flex items-center justify-center"
                style={{
                  minHeight: 340,
                  background: "hsl(var(--cream))",
                  border: "1px solid hsl(var(--border))",
                }}
              >
                {property.floorPlanUrl ? (
                  <img
                    src={property.floorPlanUrl}
                    alt={`3D floor plan of ${property.title} in ${property.location}`}
                    className="w-full object-contain"
                  />
                ) : (
                  /* SVG blueprint-style floor plan */
                  <svg
                    viewBox="0 0 600 380"
                    className="w-full max-w-xl"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {/* Grid lines */}
                    {Array.from({ length: 12 }).map((_, i) => (
                      <line
                        key={`v${i}`}
                        x1={i * 50}
                        y1={0}
                        x2={i * 50}
                        y2={380}
                        stroke="hsl(var(--border))"
                        strokeWidth="0.5"
                      />
                    ))}
                    {Array.from({ length: 8 }).map((_, i) => (
                      <line
                        key={`h${i}`}
                        x1={0}
                        y1={i * 50}
                        x2={600}
                        y2={i * 50}
                        stroke="hsl(var(--border))"
                        strokeWidth="0.5"
                      />
                    ))}

                    {/* Outer walls */}
                    <rect x={40} y={30} width={520} height={320} rx={2} fill="none" stroke="hsl(var(--charcoal))" strokeWidth={3} />

                    {/* Living Room */}
                    <rect x={40} y={30} width={220} height={170} fill="hsl(var(--orange) / 0.06)" stroke="hsl(var(--charcoal))" strokeWidth={1.5} />
                    <text x={150} y={120} textAnchor="middle" fontSize={11} fill="hsl(var(--charcoal))" fontWeight="600">Living Room</text>
                    <text x={150} y={136} textAnchor="middle" fontSize={9} fill="hsl(var(--muted-foreground))">24' × 18'</text>

                    {/* Master Bedroom */}
                    <rect x={260} y={30} width={300} height={190} fill="hsl(var(--orange) / 0.08)" stroke="hsl(var(--charcoal))" strokeWidth={1.5} />
                    <text x={410} y={125} textAnchor="middle" fontSize={11} fill="hsl(var(--charcoal))" fontWeight="600">Master Suite</text>
                    <text x={410} y={141} textAnchor="middle" fontSize={9} fill="hsl(var(--muted-foreground))">22' × 20'</text>

                    {/* Kitchen */}
                    <rect x={40} y={200} width={140} height={150} fill="hsl(25 86% 51% / 0.12)" stroke="hsl(var(--charcoal))" strokeWidth={1.5} />
                    <text x={110} y={278} textAnchor="middle" fontSize={11} fill="hsl(var(--charcoal))" fontWeight="600">Kitchen</text>
                    <text x={110} y={294} textAnchor="middle" fontSize={9} fill="hsl(var(--muted-foreground))">16' × 14'</text>

                    {/* Bedroom 2 */}
                    <rect x={180} y={200} width={160} height={150} fill="hsl(var(--orange) / 0.06)" stroke="hsl(var(--charcoal))" strokeWidth={1.5} />
                    <text x={260} y={278} textAnchor="middle" fontSize={11} fill="hsl(var(--charcoal))" fontWeight="600">Bedroom 2</text>
                    <text x={260} y={294} textAnchor="middle" fontSize={9} fill="hsl(var(--muted-foreground))">14' × 12'</text>

                    {/* Study / Bath */}
                    <rect x={340} y={220} width={110} height={130} fill="hsl(var(--orange) / 0.08)" stroke="hsl(var(--charcoal))" strokeWidth={1.5} />
                    <text x={395} y={285} textAnchor="middle" fontSize={10} fill="hsl(var(--charcoal))" fontWeight="600">Study</text>

                    {/* Terrace */}
                    <rect x={450} y={220} width={110} height={130} fill="hsl(142 70% 45% / 0.12)" stroke="hsl(142 70% 45%)" strokeWidth={1.5} strokeDasharray="5,3" />
                    <text x={505} y={283} textAnchor="middle" fontSize={10} fill="hsl(142 60% 35%)" fontWeight="600">Terrace</text>

                    {/* Door indicators */}
                    {[
                      [150, 200, 30, 0],
                      [260, 200, 30, 0],
                      [40, 115, 0, 30],
                    ].map(([x, y, w, h], i) => (
                      <rect
                        key={i}
                        x={x - (w > 0 ? w / 2 : 2)}
                        y={y - (h > 0 ? h / 2 : 2)}
                        width={w || 4}
                        height={h || 4}
                        fill="hsl(var(--cream))"
                        stroke="hsl(var(--orange))"
                        strokeWidth={2}
                      />
                    ))}

                    {/* Compass rose */}
                    <g transform="translate(555, 45)">
                      <circle cx={0} cy={0} r={15} fill="hsl(var(--charcoal))" />
                      <text x={0} y={5} textAnchor="middle" fontSize={12} fill="hsl(var(--orange))" fontWeight="700">N</text>
                    </g>

                    {/* Scale bar */}
                    <g transform="translate(42, 360)">
                      <line x1={0} y1={0} x2={60} y2={0} stroke="hsl(var(--charcoal))" strokeWidth={1.5} />
                      <line x1={0} y1={-4} x2={0} y2={4} stroke="hsl(var(--charcoal))" strokeWidth={1.5} />
                      <line x1={60} y1={-4} x2={60} y2={4} stroke="hsl(var(--charcoal))" strokeWidth={1.5} />
                      <text x={30} y={-6} textAnchor="middle" fontSize={8} fill="hsl(var(--muted-foreground))">20 ft</text>
                    </g>
                  </svg>
                )}
              </div>

              {/* Room legend */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { name: "Living Room", size: "24' × 18'", color: "hsl(var(--orange))" },
                  { name: "Master Suite", size: "22' × 20'", color: "hsl(var(--orange))" },
                  { name: "Kitchen", size: "16' × 14'", color: "hsl(var(--orange))" },
                  { name: "Bedroom 2", size: "14' × 12'", color: "hsl(var(--orange))" },
                  { name: "Study", size: "11' × 13'", color: "hsl(var(--orange))" },
                  { name: "Terrace", size: "11' × 13'", color: "hsl(142 70% 45%)" },
                ].map(({ name, size, color }) => (
                  <div
                    key={name}
                    className="flex items-center gap-3 p-3"
                    style={{ background: "hsl(var(--cream))" }}
                  >
                    <div
                      className="w-3 h-3 rounded-sm flex-shrink-0"
                      style={{ background: color, opacity: 0.7 }}
                    />
                    <div>
                      <div className="text-xs font-semibold" style={{ color: "hsl(var(--charcoal))" }}>
                        {name}
                      </div>
                      <div className="text-[10px]" style={{ color: "hsl(var(--muted-foreground))" }}>
                        {size}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
  );
}
