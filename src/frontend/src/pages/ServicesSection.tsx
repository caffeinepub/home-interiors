import { Grid3X3, Hammer, Layers, Paintbrush, Zap } from "lucide-react";
import { useEffect, useRef } from "react";

const services = [
  {
    icon: Hammer,
    title: "Carpenter Work",
    description:
      "Custom wardrobes, TV units, modular furniture, and bespoke woodwork crafted with precision and premium-grade materials for lasting elegance.",
    highlight: "Wardrobes · TV Units · Shelving",
  },
  {
    icon: Zap,
    title: "Electrician Work",
    description:
      "Certified electrical installations, wiring, MCB panels, lighting circuits, and smart home setups following all safety standards and regulations.",
    highlight: "Wiring · Panels · Lighting",
  },
  {
    icon: Layers,
    title: "False Ceiling Work",
    description:
      "Designer POP, gypsum, and grid false ceilings with LED cove lighting and custom geometric patterns to transform any room into a showpiece.",
    highlight: "POP · Gypsum · LED Cove",
  },
  {
    icon: Paintbrush,
    title: "Painting Work",
    description:
      "Interior and exterior painting with premium brands, texture finishes, wall art, and protective coatings applied by skilled professionals.",
    highlight: "Interior · Texture · Wall Art",
  },
  {
    icon: Grid3X3,
    title: "Modular Work",
    description:
      "Factory-finished modular kitchens, cabinets, and storage solutions with premium hardware fittings — designed for Indian homes.",
    highlight: "Kitchens · Cabinets · Storage",
  },
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const cards = Array.from(
              entry.target.querySelectorAll<HTMLElement>(".service-card"),
            );
            for (let i = 0; i < cards.length; i++) {
              cards[i].style.animationDelay = `${i * 0.12}s`;
              cards[i].classList.add("animate-slideUp");
            }
            observer.disconnect();
          }
        }
      },
      { threshold: 0.1 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-background py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center mb-14">
          <p
            className="font-body text-sm font-semibold tracking-widest uppercase mb-3"
            style={{ color: "#d4af37" }}
          >
            What We Offer
          </p>
          <h2 className="section-title mb-4 text-navy">Our Services</h2>
          <div className="divider-gold mx-auto mb-5" />
          <p className="section-subtitle max-w-2xl mx-auto">
            End-to-end interior solutions delivered by skilled craftsmen with
            over 8 years of experience in Bangalore.
          </p>
        </div>

        {/* Services Grid */}
        <div
          ref={sectionRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-8"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                data-ocid={`service-card-${service.title.toLowerCase().replace(/\s+/g, "-")}`}
                className="service-card card-elevated p-7 opacity-0 group border border-border"
              >
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-smooth group-hover:scale-110"
                  style={{ backgroundColor: "rgba(30,58,95,0.08)" }}
                >
                  <Icon size={22} style={{ color: "#1e3a5f" }} />
                </div>

                {/* Content */}
                <h3 className="font-display font-semibold text-lg text-navy mb-2">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {service.description}
                </p>

                {/* Tag */}
                <div className="flex items-center gap-1.5">
                  <div
                    className="w-6 h-0.5 rounded-full"
                    style={{ backgroundColor: "#d4af37" }}
                  />
                  <span
                    className="text-xs font-body font-medium"
                    style={{ color: "#d4af37" }}
                  >
                    {service.highlight}
                  </span>
                </div>
              </div>
            );
          })}

          {/* CTA Card */}
          <div
            className="service-card col-span-1 sm:col-span-2 lg:col-span-1 p-7 opacity-0 flex flex-col items-center justify-center text-center rounded-xl"
            style={{
              background: "linear-gradient(135deg, #1e3a5f 0%, #0f2240 100%)",
              border: "1px solid rgba(212,175,55,0.3)",
            }}
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
              style={{ backgroundColor: "rgba(212,175,55,0.15)" }}
            >
              <span
                className="text-2xl font-display font-bold"
                style={{ color: "#d4af37" }}
              >
                +
              </span>
            </div>
            <h3 className="font-display font-semibold text-lg text-white mb-2">
              Need a Custom Quote?
            </h3>
            <p className="text-white/65 text-sm mb-6 leading-relaxed">
              Tell us about your project and we&apos;ll provide a free detailed
              estimate.
            </p>
            <button
              type="button"
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              data-ocid="services-cta-quote"
              className="btn-accent text-sm px-6 py-2.5 rounded-lg shadow-gold"
            >
              Get Free Quote
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
