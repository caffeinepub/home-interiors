import { Award, ChevronDown, Clock, Star } from "lucide-react";
import { useEffect, useRef } from "react";

const badges = [
  { icon: Clock, label: "8+ Years Experience" },
  { icon: Award, label: "500+ Projects Done" },
  { icon: Star, label: "100% Satisfaction" },
];

export default function HeroSection() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const badgesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const items = [headingRef.current, subRef.current, badgesRef.current];
    for (const [i, el] of items.entries()) {
      if (!el) continue;
      el.style.animationDelay = `${i * 0.18}s`;
      el.classList.add("animate-slideUp");
    }
  }, []);

  const scrollToServices = () => {
    document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-interior.dim_1600x900.jpg')",
        }}
      />

      {/* Gradient overlays */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(30,58,95,0.88) 0%, rgba(15,34,64,0.75) 60%, rgba(0,0,0,0.5) 100%)",
        }}
      />
      {/* Gold shimmer accent line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-1"
        style={{
          background:
            "linear-gradient(90deg, transparent, #d4af37, transparent)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 md:px-6 text-center py-24 pt-32">
        {/* Tag */}
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 border border-white/20 backdrop-blur-sm animate-zoomIn"
          style={{ backgroundColor: "rgba(212,175,55,0.15)" }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: "#d4af37" }}
          />
          <span className="text-white/90 text-xs font-body font-medium tracking-widest uppercase">
            Bangalore&apos;s Premium Interior Contractor
          </span>
        </div>

        {/* Main Heading */}
        <h1
          ref={headingRef}
          className="hero-text text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white mb-6 max-w-5xl mx-auto opacity-0"
          style={{ lineHeight: "1.1" }}
        >
          Transform Your Space with{" "}
          <span className="gold-accent" style={{ color: "#d4af37" }}>
            Expert Interior
          </span>{" "}
          Solutions
        </h1>

        {/* Sub-heading */}
        <p
          ref={subRef}
          className="text-white/80 text-base md:text-xl font-body font-light mb-10 tracking-wide opacity-0"
        >
          False Ceiling &nbsp;|&nbsp; Electrician &nbsp;|&nbsp; Carpenter
          &nbsp;|&nbsp; Painting &nbsp;|&nbsp; Modular Work
        </p>

        {/* CTAs */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14 animate-fadeIn"
          style={{ animationDelay: "0.5s" }}
        >
          <button
            type="button"
            onClick={scrollToContact}
            data-ocid="hero-cta-quote"
            className="btn-accent text-base px-8 py-4 rounded-xl shadow-gold font-semibold flex items-center gap-2"
          >
            Get Free Quote
          </button>
          <a
            href="tel:6387392833"
            data-ocid="hero-cta-call"
            className="btn-outline-light text-base px-8 py-4 rounded-xl flex items-center gap-2"
          >
            Call: 63873 92833
          </a>
        </div>

        {/* Trust badges */}
        <div
          ref={badgesRef}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 opacity-0"
        >
          {badges.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2 text-white/75 text-sm font-body"
            >
              <Icon size={16} style={{ color: "#d4af37" }} />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        type="button"
        onClick={scrollToServices}
        aria-label="Scroll to services"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/50 hover:text-white transition-smooth animate-bounce"
      >
        <span className="text-xs font-body tracking-widest uppercase">
          Explore
        </span>
        <ChevronDown size={18} />
      </button>
    </div>
  );
}
