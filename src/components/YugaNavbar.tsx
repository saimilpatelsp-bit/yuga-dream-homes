import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Properties", href: "#properties" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function YugaNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-charcoal shadow-lg py-3"
          : "bg-transparent py-5"
      }`}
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

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          style={{ color: "hsl(0 0% 95%)" }}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-charcoal border-t border-charcoal-soft">
          <nav className="flex flex-col py-4">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNav(link.href)}
                className="px-8 py-3 text-left text-sm font-medium tracking-wide text-left transition-colors"
                style={{ color: "hsl(0 0% 90%)" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "hsl(var(--orange))")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "hsl(0 0% 90%)")
                }
              >
                {link.label}
              </button>
            ))}
            <div className="px-8 pt-3">
              <button
                onClick={() => handleNav("#contact")}
                className="btn-primary w-full justify-center text-xs py-3"
              >
                Get in Touch
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
