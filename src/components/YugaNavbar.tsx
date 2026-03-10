import { useState, useEffect } from "react";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Properties", href: "#properties" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function YugaNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setSheetOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header role="banner"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
      style={{
        background: scrolled
          ? "hsl(0 0% 8% / 0.95)"
          : "hsl(0 0% 0% / 0.15)",
        backdropFilter: "blur(16px) saturate(180%)",
        WebkitBackdropFilter: "blur(16px) saturate(180%)",
        borderBottom: scrolled
          ? "1px solid hsl(0 0% 100% / 0.08)"
          : "1px solid transparent",
      }}
    >
      <div className="container mx-auto flex items-center justify-between px-6">
        {/* Logo */}
        <button
          onClick={() => handleNav("#home")}
          className="flex flex-col leading-none focus:outline-none"
        >
          <span
            className="font-display text-xl font-bold tracking-wide"
            style={{ color: "hsl(var(--orange))" }}
          >
            YUGA
          </span>
          <span
            className="text-[10px] font-medium tracking-[0.3em] uppercase"
            style={{ color: scrolled ? "hsl(0 0% 85%)" : "hsl(0 0% 90%)" }}
          >
            Realtors
          </span>
        </button>

        {/* Desktop nav */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNav(link.href)}
              className="nav-link nav-link-light min-h-[44px] flex items-center"
            >
              {link.label}
            </button>
          ))}
          <a
            href="https://wa.me/919737663396?text=Hi%20Yuga%20Realtors!%20I%27d%20like%20to%20know%20more%20about%20your%20properties."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-xs"
          >
            Get in Touch
          </a>
        </nav>

        {/* Mobile Sheet menu */}
        <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
          <SheetTrigger asChild>
            <button
              className="md:hidden w-11 h-11 flex items-center justify-center rounded-sm focus:outline-none"
              aria-label="Toggle menu"
              style={{
                color: "hsl(0 0% 100%)",
                background: "hsl(var(--orange) / 0.2)",
                border: "1px solid hsl(var(--orange) / 0.4)",
              }}
            >
              <Menu size={22} />
            </button>
          </SheetTrigger>
          <SheetContent
            side="bottom"
            className="w-full border-t-0 p-0 rounded-t-2xl max-h-[85vh]"
            style={{
              background: "hsl(0 0% 8% / 0.96)",
              backdropFilter: "blur(24px) saturate(180%)",
              WebkitBackdropFilter: "blur(24px) saturate(180%)",
            }}
          >
            <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
            {/* Bottom-sheet drag handle */}
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-10 h-1 rounded-full" style={{ background: "hsl(0 0% 40%)" }} />
            </div>
            <div className="flex flex-col px-8 pb-8">
              <div className="mb-6 text-center">
                <span
                  className="font-display text-2xl font-bold"
                  style={{ color: "hsl(var(--orange))" }}
                >
                  YUGA
                </span>
                <span
                  className="text-[10px] font-medium tracking-[0.3em] uppercase block"
                  style={{ color: "hsl(0 0% 55%)" }}
                >
                  Realtors
                </span>
              </div>

              <nav className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <button
                    key={link.label}
                    onClick={() => handleNav(link.href)}
                    className="min-h-[48px] flex items-center text-left text-base font-medium tracking-wide transition-colors border-b"
                    style={{
                      color: "hsl(0 0% 85%)",
                      borderColor: "hsl(0 0% 100% / 0.06)",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "hsl(var(--orange))")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "hsl(0 0% 85%)")
                    }
                  >
                    {link.label}
                  </button>
                ))}
              </nav>

              <div className="mt-6">
                <a
                  href="https://wa.me/919737663396?text=Hi%20Yuga%20Realtors!%20I%27d%20like%20to%20know%20more%20about%20your%20properties."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full justify-center text-xs"
                >
                  Get in Touch
                </a>
              </div>

              <div className="pt-6 text-center">
                <p className="text-[10px]" style={{ color: "hsl(0 0% 35%)" }}>
                  © {new Date().getFullYear()} Yuga Realtors
                </p>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
