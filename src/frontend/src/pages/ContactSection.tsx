import {
  AlertCircle,
  CheckCircle,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

type FormState = {
  name: string;
  email: string;
  mobile: string;
  workDetails: string;
};

type SubmitStatus = "idle" | "loading" | "success" | "error";

const PHONE = "6387392833";
const ADDRESS =
  "Ashwath Nagar, Thanisandra, Bengaluru, Geddalahalli, Karnataka 560077";
const MAP_EMBED =
  "https://maps.google.com/maps?q=Ashwath+Nagar,+Thanisandra,+Bengaluru,+Karnataka+560077&t=&z=15&ie=UTF8&iwloc=&output=embed";

export default function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    mobile: "",
    workDetails: "",
  });
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const els = Array.from(
              entry.target.querySelectorAll<HTMLElement>(".contact-animate"),
            );
            for (let i = 0; i < els.length; i++) {
              els[i].style.animationDelay = `${i * 0.12}s`;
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

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.mobile || !form.workDetails) return;
    setStatus("loading");
    try {
      // Simulate form submission (backend method not yet available)
      await new Promise((resolve) => setTimeout(resolve, 1200));
      setStatus("success");
      setForm({ name: "", email: "", mobile: "", workDetails: "" });
      setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  return (
    <section
      className="py-20 md:py-28"
      style={{
        background: "linear-gradient(180deg, #f5f7fa 0%, #eef1f6 100%)",
      }}
    >
      <div className="container mx-auto px-4 md:px-6" ref={sectionRef}>
        {/* Section Header */}
        <div className="text-center mb-14">
          <p
            className="font-body text-sm font-semibold tracking-widest uppercase mb-3"
            style={{ color: "#d4af37" }}
          >
            Let&apos;s Work Together
          </p>
          <h2 className="section-title mb-4 text-navy contact-animate opacity-0">
            Contact Us
          </h2>
          <div className="divider-gold mx-auto mb-5" />
          <p className="section-subtitle max-w-xl mx-auto">
            Get a free site visit and detailed estimate. We respond within 24
            hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-14">
          {/* Left: Contact Info */}
          <div className="space-y-6 contact-animate opacity-0">
            <div className="bg-card rounded-2xl p-6 shadow-md border border-border">
              <h3 className="font-display font-semibold text-lg text-navy mb-5">
                Get in Touch
              </h3>

              <a
                href={`tel:${PHONE}`}
                data-ocid="contact-phone"
                className="flex items-center gap-4 p-4 rounded-xl mb-3 transition-smooth hover:shadow-sm group"
                style={{ backgroundColor: "rgba(30,58,95,0.04)" }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "rgba(30,58,95,0.1)" }}
                >
                  <Phone size={18} style={{ color: "#1e3a5f" }} />
                </div>
                <div>
                  <p className="text-xs font-body font-medium text-muted-foreground mb-0.5">
                    Phone
                  </p>
                  <p className="font-body font-semibold text-navy group-hover:underline">
                    +91 {PHONE}
                  </p>
                </div>
              </a>

              <a
                href={`https://wa.me/91${PHONE}?text=Hello%2C%20I%20would%20like%20a%20free%20quote%20for%20interior%20work.`}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="contact-whatsapp"
                className="flex items-center gap-4 p-4 rounded-xl mb-3 transition-smooth hover:shadow-sm group"
                style={{ backgroundColor: "rgba(37,211,102,0.06)" }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "rgba(37,211,102,0.12)" }}
                >
                  <MessageSquare size={18} style={{ color: "#25D366" }} />
                </div>
                <div>
                  <p className="text-xs font-body font-medium text-muted-foreground mb-0.5">
                    WhatsApp
                  </p>
                  <p className="font-body font-semibold text-navy group-hover:underline">
                    Chat with us instantly
                  </p>
                </div>
              </a>

              <div
                className="flex items-start gap-4 p-4 rounded-xl"
                style={{ backgroundColor: "rgba(30,58,95,0.04)" }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "rgba(30,58,95,0.1)" }}
                >
                  <MapPin size={18} style={{ color: "#1e3a5f" }} />
                </div>
                <div>
                  <p className="text-xs font-body font-medium text-muted-foreground mb-0.5">
                    Address
                  </p>
                  <p className="font-body text-sm text-foreground leading-relaxed">
                    {ADDRESS}
                  </p>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden shadow-md border border-border aspect-video">
              <iframe
                title="Office Location Map"
                src={MAP_EMBED}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="contact-animate opacity-0">
            <div className="bg-card rounded-2xl p-6 md:p-8 shadow-md border border-border">
              <h3 className="font-display font-semibold text-lg text-navy mb-1">
                Request a Free Quote
              </h3>
              <p className="text-muted-foreground text-sm mb-6">
                Fill in your details and we&apos;ll call you back within 24
                hours.
              </p>

              {status === "success" && (
                <div
                  className="flex items-center gap-3 p-4 rounded-xl mb-6 text-sm font-body animate-fadeIn"
                  style={{
                    backgroundColor: "rgba(22,163,74,0.08)",
                    border: "1px solid rgba(22,163,74,0.2)",
                  }}
                >
                  <CheckCircle size={18} style={{ color: "#16a34a" }} />
                  <span className="text-foreground font-medium">
                    Thank you! We&apos;ll get back to you within 24 hours.
                  </span>
                </div>
              )}

              {status === "error" && (
                <div
                  className="flex items-center gap-3 p-4 rounded-xl mb-6 text-sm font-body animate-fadeIn"
                  style={{
                    backgroundColor: "rgba(220,38,38,0.08)",
                    border: "1px solid rgba(220,38,38,0.2)",
                  }}
                >
                  <AlertCircle size={18} style={{ color: "#dc2626" }} />
                  <span className="text-foreground">
                    Something went wrong. Please call us directly.
                  </span>
                </div>
              )}

              <form
                onSubmit={handleSubmit}
                className="space-y-4"
                data-ocid="contact-form"
              >
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-body font-medium text-foreground mb-1.5"
                  >
                    Full Name <span style={{ color: "#d4af37" }}>*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    data-ocid="contact-input-name"
                    className="w-full px-4 py-3 rounded-xl border border-input bg-background font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition-smooth"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="mobile"
                      className="block text-sm font-body font-medium text-foreground mb-1.5"
                    >
                      Mobile Number <span style={{ color: "#d4af37" }}>*</span>
                    </label>
                    <input
                      id="mobile"
                      name="mobile"
                      type="tel"
                      required
                      value={form.mobile}
                      onChange={handleChange}
                      placeholder="+91 XXXXX XXXXX"
                      data-ocid="contact-input-mobile"
                      className="w-full px-4 py-3 rounded-xl border border-input bg-background font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition-smooth"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-body font-medium text-foreground mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      data-ocid="contact-input-email"
                      className="w-full px-4 py-3 rounded-xl border border-input bg-background font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition-smooth"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="workDetails"
                    className="block text-sm font-body font-medium text-foreground mb-1.5"
                  >
                    Work Details <span style={{ color: "#d4af37" }}>*</span>
                  </label>
                  <textarea
                    id="workDetails"
                    name="workDetails"
                    required
                    rows={4}
                    value={form.workDetails}
                    onChange={handleChange}
                    placeholder="Describe the work you need — e.g. false ceiling in 2BHK, 1000 sqft living room..."
                    data-ocid="contact-input-work-details"
                    className="w-full px-4 py-3 rounded-xl border border-input bg-background font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition-smooth resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  data-ocid="contact-submit"
                  className="w-full py-3.5 rounded-xl font-body font-semibold text-sm flex items-center justify-center gap-2 transition-smooth disabled:opacity-70 disabled:cursor-not-allowed"
                  style={{ backgroundColor: "#1e3a5f", color: "#ffffff" }}
                >
                  {status === "loading" ? (
                    <>
                      <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Send Request
                    </>
                  )}
                </button>

                <p className="text-center text-xs font-body text-muted-foreground mt-3">
                  Or call us directly at{" "}
                  <a
                    href={`tel:${PHONE}`}
                    className="font-semibold hover:underline"
                    style={{ color: "#d4af37" }}
                  >
                    +91 {PHONE}
                  </a>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
