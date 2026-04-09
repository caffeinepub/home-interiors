import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const services = [
  "False Ceiling Work",
  "Electrician Work",
  "Carpenter Work",
  "Painting Work",
  "Modular Work",
];

export default function Footer() {
  const year = new Date().getFullYear();

  const handleNavClick = (href: string) => {
    const id = href.slice(1);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer style={{ backgroundColor: "#0f2240" }} className="text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 md:px-6 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <span
                className="font-display font-bold text-xl"
                style={{ color: "#d4af37" }}
              >
                Home Interiors
              </span>
              <p className="text-white/60 text-sm mt-1">
                False Ceiling &amp; Electrician Contractor
              </p>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-5">
              Delivering premium interior solutions across Bangalore for over 8
              years. Quality, craftsmanship, and trust in every project.
            </p>
            <div
              className="w-10 h-0.5 rounded-full"
              style={{ backgroundColor: "#d4af37" }}
            />
          </div>

          {/* Quick Links */}
          <div>
            <h3
              className="font-display font-semibold text-base mb-4"
              style={{ color: "#d4af37" }}
            >
              Quick Links
            </h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="text-white/65 hover:text-white text-sm transition-smooth hover:pl-1 inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3
              className="font-display font-semibold text-base mb-4"
              style={{ color: "#d4af37" }}
            >
              Our Services
            </h3>
            <ul className="space-y-2">
              {services.map((svc) => (
                <li key={svc} className="text-white/65 text-sm">
                  {svc}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3
              className="font-display font-semibold text-base mb-4"
              style={{ color: "#d4af37" }}
            >
              Contact Us
            </h3>
            <div className="space-y-3">
              <a
                href="tel:6387392833"
                className="flex items-start gap-3 text-white/70 hover:text-white text-sm transition-smooth group"
              >
                <Phone
                  size={15}
                  className="mt-0.5 flex-shrink-0 group-hover:text-accent"
                  style={{ color: "#d4af37" }}
                />
                <span>+91 6387392833</span>
              </a>
              <a
                href="https://wa.me/916387392833"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-white/70 hover:text-white text-sm transition-smooth group"
              >
                <ExternalLink
                  size={15}
                  className="mt-0.5 flex-shrink-0"
                  style={{ color: "#d4af37" }}
                />
                <span>WhatsApp Us</span>
              </a>
              <div className="flex items-start gap-3 text-white/70 text-sm">
                <MapPin
                  size={15}
                  className="mt-0.5 flex-shrink-0"
                  style={{ color: "#d4af37" }}
                />
                <span>
                  Ashwath Nagar, Thanisandra, Bengaluru, Geddalahalli, Karnataka
                  560077
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/50 text-xs text-center sm:text-left">
            &copy; {year} Home Interiors False Ceiling &amp; Electrician
            Contractor. All rights reserved.
          </p>
          <p className="text-white/40 text-xs">
            Built with love using{" "}
            <a
              href="https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/70 transition-smooth underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
