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
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
      style={{
        background: scrolled
          ? "hsl(0 0% 8% / 0.72)"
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
        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNav(link.href)}
              className={`nav-link ${scrolled ? "" : "nav-link-light"}`}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNav("#contact")}
            className="btn-primary text-xs py-3 px-6"
          >
            Get in Touch
          </button>
        </nav>

        {/* Mobile Sheet menu */}
        <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
          <SheetTrigger asChild>
            <button
              className="md:hidden p-2 focus:outline-none"
              aria-label="Toggle menu"
              style={{ color: "hsl(0 0% 95%)" }}
            >
              <Menu size={24} />
            </button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-[300px] border-l-0 p-0"
            style={{
              background: "hsl(0 0% 8% / 0.92)",
              backdropFilter: "blur(24px) saturate(180%)",
              WebkitBackdropFilter: "blur(24px) saturate(180%)",
            }}
          >
            <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
            <div className="flex flex-col h-full pt-16 px-8">
              <div className="mb-10">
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
                    className="py-4 text-left text-sm font-medium tracking-wide transition-colors border-b"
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

              <div className="mt-8">
                <button
                  onClick={() => handleNav("#contact")}
                  className="btn-primary w-full justify-center text-xs py-3"
                >
                  Get in Touch
                </button>
              </div>

              <div className="mt-auto pb-8">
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
