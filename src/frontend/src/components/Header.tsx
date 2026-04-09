import { useIsMobile } from "@/hooks/use-mobile";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const isMobile = useIsMobile();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);

      const sections = navLinks.map((l) => l.href.slice(1));
      let current = "home";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 100) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const id = href.slice(1);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        data-ocid="header-nav"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "shadow-lg" : "bg-transparent"
        }`}
        style={{
          backgroundColor: scrolled ? "#1e3a5f" : "transparent",
        }}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo / Brand */}
            <button
              type="button"
              onClick={() => handleNavClick("#home")}
              className="flex flex-col leading-tight transition-smooth hover:opacity-90"
            >
              <span
                className="font-display font-bold text-lg md:text-xl"
                style={{ color: "#d4af37" }}
              >
                Home Interiors
              </span>
              <span className="font-body text-xs font-light text-white/80 tracking-wide hidden sm:block">
                False Ceiling &amp; Electrician Contractor
              </span>
            </button>

            {/* Desktop Nav */}
            <nav
              className="hidden md:flex items-center gap-1"
              aria-label="Main navigation"
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  data-ocid={`nav-${link.label.toLowerCase().replace(" ", "-")}`}
                  className={`px-4 py-2 rounded-lg font-body font-medium text-sm transition-smooth relative ${
                    activeSection === link.href.slice(1)
                      ? "text-white"
                      : "text-white/75 hover:text-white"
                  }`}
                >
                  {link.label}
                  {activeSection === link.href.slice(1) && (
                    <span
                      className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full"
                      style={{ backgroundColor: "#d4af37" }}
                    />
                  )}
                </a>
              ))}
              <a
                href="tel:6387392833"
                data-ocid="header-cta-phone"
                className="ml-4 flex items-center gap-2 px-4 py-2 rounded-lg font-body font-semibold text-sm transition-smooth hover:scale-105"
                style={{ backgroundColor: "#d4af37", color: "#1e3a5f" }}
              >
                <Phone size={14} />
                <span>Call Now</span>
              </a>
            </nav>

            {/* Mobile Hamburger */}
            <button
              type="button"
              className="md:hidden p-2 rounded-lg text-white transition-smooth hover:bg-white/10"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              data-ocid="mobile-menu-toggle"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobile && (
        <div
          className={`fixed inset-0 z-40 transition-all duration-300 ${
            menuOpen
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }`}
          style={{ backgroundColor: "rgba(30, 58, 95, 0.97)" }}
        >
          <div className="flex flex-col items-center justify-center h-full gap-4 px-8">
            {navLinks.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                data-ocid={`mobile-nav-${link.label.toLowerCase().replace(" ", "-")}`}
                className={`font-display font-semibold text-2xl transition-smooth hover:scale-105 ${
                  menuOpen ? "animate-fadeIn" : ""
                }`}
                style={{
                  color:
                    activeSection === link.href.slice(1)
                      ? "#d4af37"
                      : "#ffffff",
                  animationDelay: `${i * 0.08}s`,
                }}
              >
                {link.label}
              </a>
            ))}
            <div
              className="mt-6 w-16 h-0.5 rounded-full"
              style={{ backgroundColor: "#d4af37" }}
            />
            <a
              href="tel:6387392833"
              className="flex items-center gap-2 mt-2 px-6 py-3 rounded-xl font-body font-semibold text-lg"
              style={{ backgroundColor: "#d4af37", color: "#1e3a5f" }}
            >
              <Phone size={18} />
              6387392833
            </a>
          </div>
        </div>
      )}
    </>
  );
}
