import { Briefcase, CheckCircle, ThumbsUp, Users } from "lucide-react";
import { useEffect, useRef } from "react";

const stats = [
  { icon: Briefcase, value: "500+", label: "Projects Completed" },
  { icon: Users, value: "400+", label: "Happy Clients" },
  { icon: CheckCircle, value: "8+", label: "Years Experience" },
  { icon: ThumbsUp, value: "100%", label: "Satisfaction Rate" },
];

const qualities = [
  "Skilled and certified team of craftsmen",
  "Premium quality materials from top brands",
  "Affordable pricing with no hidden charges",
  "Timely project completion guaranteed",
  "Free site visit and detailed cost estimation",
  "Post-project support and warranty coverage",
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const els = Array.from(
              entry.target.querySelectorAll<HTMLElement>(".about-animate"),
            );
            for (let i = 0; i < els.length; i++) {
              els[i].style.animationDelay = `${i * 0.1}s`;
              els[i].classList.add("animate-slideUp");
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
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4 md:px-6" ref={sectionRef}>
        {/* Section Header */}
        <div className="text-center mb-14">
          <p
            className="font-body text-sm font-semibold tracking-widest uppercase mb-3"
            style={{ color: "#d4af37" }}
          >
            Our Story
          </p>
          <h2 className="section-title mb-4 text-navy about-animate opacity-0">
            About Us
          </h2>
          <div className="divider-gold mx-auto mb-5" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Image */}
          <div className="about-animate opacity-0">
            <div className="relative rounded-2xl overflow-hidden shadow-elevated aspect-[4/3]">
              <img
                src="/assets/generated/hero-interior.dim_1600x900.jpg"
                alt="Our interior work — false ceiling with LED lighting"
                className="w-full h-full object-cover"
              />
              {/* Badge overlay */}
              <div
                className="absolute bottom-6 left-6 px-5 py-3 rounded-xl shadow-lg backdrop-blur-sm border border-white/20"
                style={{ backgroundColor: "rgba(30,58,95,0.92)" }}
              >
                <p
                  className="font-display font-bold text-2xl"
                  style={{ color: "#d4af37" }}
                >
                  8+
                </p>
                <p className="text-white/80 text-xs font-body">
                  Years of Excellence
                </p>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div>
            <div className="about-animate opacity-0 mb-5">
              <h3 className="font-display font-bold text-2xl md:text-3xl text-navy mb-4">
                Transforming Homes Across Bangalore Since 2016
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Home Interiors is a trusted interior contractor based in Ashwath
                Nagar, Thanisandra, Bengaluru. With over{" "}
                <strong className="text-navy font-semibold">
                  8 years of hands-on experience
                </strong>
                , we have successfully completed 500+ projects ranging from
                luxury residences to commercial spaces.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Our skilled team of craftsmen specializes in false ceiling
                design, electrical installations, carpentry, painting, and
                modular work. We pride ourselves on delivering{" "}
                <strong className="text-navy font-semibold">
                  premium quality at affordable prices
                </strong>
                , always on time and within budget.
              </p>
            </div>

            {/* Quality checklist */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 about-animate opacity-0">
              {qualities.map((q) => (
                <li
                  key={q}
                  className="flex items-start gap-2.5 text-sm font-body text-foreground"
                >
                  <CheckCircle
                    size={16}
                    className="flex-shrink-0 mt-0.5"
                    style={{ color: "#d4af37" }}
                  />
                  {q}
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              data-ocid="about-cta-quote"
              className="btn-primary text-sm px-7 py-3 rounded-xl shadow-md about-animate opacity-0"
            >
              Get Free Consultation
            </button>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-16">
          {stats.map(({ icon: Icon, value, label }, i) => (
            <div
              key={label}
              className="about-animate opacity-0 rounded-xl p-6 text-center border shadow-sm transition-smooth hover:shadow-md hover:-translate-y-1"
              style={{
                backgroundColor: "rgba(30,58,95,0.04)",
                borderColor: "rgba(30,58,95,0.10)",
                animationDelay: `${i * 0.08}s`,
              }}
            >
              <Icon
                size={24}
                className="mx-auto mb-3"
                style={{ color: "#d4af37" }}
              />
              <p className="font-display font-bold text-2xl md:text-3xl text-navy">
                {value}
              </p>
              <p className="text-muted-foreground text-xs md:text-sm font-body mt-1">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
