import { X, ZoomIn } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const galleryItems = [
  {
    src: "/assets/generated/gallery-false-ceiling.dim_800x600.jpg",
    title: "False Ceiling Design",
    category: "False Ceiling",
    description: "Modern POP false ceiling with LED cove lighting",
  },
  {
    src: "/assets/generated/gallery-modular.dim_800x600.jpg",
    title: "Modular Kitchen",
    category: "Modular",
    description:
      "Premium modular kitchen with dark blue palette and gold accents",
  },
  {
    src: "/assets/generated/gallery-electrical.dim_800x600.jpg",
    title: "Electrical Work",
    category: "Electrician",
    description: "Professional panel installation and cable management",
  },
  {
    src: "/assets/generated/gallery-painting.dim_800x600.jpg",
    title: "Interior Painting",
    category: "Painting",
    description: "Textured finish with premium paint on accent wall",
  },
  {
    src: "/assets/generated/hero-interior.dim_1600x900.jpg",
    title: "Living Room Interior",
    category: "False Ceiling",
    description: "Complete living room transformation with LED ceiling",
  },
  {
    src: "/assets/generated/gallery-modular.dim_800x600.jpg",
    title: "Wardrobe Design",
    category: "Carpenter",
    description: "Custom built-in wardrobes with premium finish",
  },
];

const categories = [
  "All",
  "False Ceiling",
  "Electrician",
  "Modular",
  "Painting",
  "Carpenter",
];

type GalleryItem = (typeof galleryItems)[number];

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  const filtered =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((g) => g.category === activeCategory);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const items = Array.from(
              entry.target.querySelectorAll<HTMLElement>(".gallery-item"),
            );
            for (let i = 0; i < items.length; i++) {
              items[i].style.animationDelay = `${i * 0.1}s`;
              items[i].classList.add("animate-zoomIn");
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

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxItem(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section className="py-20 md:py-28" style={{ backgroundColor: "#f5f7fa" }}>
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p
            className="font-body text-sm font-semibold tracking-widest uppercase mb-3"
            style={{ color: "#d4af37" }}
          >
            Our Work
          </p>
          <h2 className="section-title mb-4 text-navy">Project Gallery</h2>
          <div className="divider-gold mx-auto mb-5" />
          <p className="section-subtitle max-w-xl mx-auto">
            A showcase of our finest work — from intricate false ceilings to
            complete interior transformations.
          </p>
        </div>

        {/* Category Filter */}
        <div
          className="flex flex-wrap justify-center gap-2 mb-10"
          data-ocid="gallery-filter"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              data-ocid={`gallery-filter-${cat.toLowerCase().replace(/\s+/g, "-")}`}
              className={`px-4 py-1.5 rounded-full text-sm font-body font-medium transition-smooth ${
                activeCategory === cat
                  ? "text-white shadow-md"
                  : "text-muted-foreground hover:text-foreground bg-card hover:bg-muted/60"
              }`}
              style={
                activeCategory === cat ? { backgroundColor: "#1e3a5f" } : {}
              }
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div
          ref={sectionRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5"
          data-ocid="gallery-grid"
        >
          {filtered.map((item, i) => (
            <button
              key={`${item.title}-${i}`}
              type="button"
              onClick={() => setLightboxItem(item)}
              data-ocid={`gallery-item-${i}`}
              className="gallery-item relative overflow-hidden rounded-xl opacity-0 group text-left shadow-md hover:shadow-elevated transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-5">
                <div className="flex items-end justify-between">
                  <div>
                    <span
                      className="inline-block text-xs font-body font-semibold px-2 py-0.5 rounded-full mb-2"
                      style={{ backgroundColor: "#d4af37", color: "#1e3a5f" }}
                    >
                      {item.category}
                    </span>
                    <p className="font-display font-semibold text-white text-base">
                      {item.title}
                    </p>
                    <p className="text-white/70 text-xs mt-0.5 font-body">
                      {item.description}
                    </p>
                  </div>
                  <div className="text-white/80 mb-1">
                    <ZoomIn size={18} />
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxItem && (
        <dialog
          open
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm animate-zoomIn w-full max-w-none m-0 border-0"
          aria-label={lightboxItem.title}
          onClose={() => setLightboxItem(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxItem(null)}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-smooth"
            aria-label="Close lightbox"
          >
            <X size={20} />
          </button>
          <div className="max-w-3xl w-full">
            <img
              src={lightboxItem.src}
              alt={lightboxItem.title}
              className="w-full rounded-xl shadow-elevated"
            />
            <div className="mt-4 text-center">
              <p className="font-display font-semibold text-white text-xl">
                {lightboxItem.title}
              </p>
              <p className="text-white/65 text-sm mt-1 font-body">
                {lightboxItem.description}
              </p>
            </div>
          </div>
        </dialog>
      )}
    </section>
  );
}
