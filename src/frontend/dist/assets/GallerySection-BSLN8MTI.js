import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, X } from "./index-CmTP3393.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "11", x2: "11", y1: "8", y2: "14", key: "1vmskp" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
];
const ZoomIn = createLucideIcon("zoom-in", __iconNode);
const galleryItems = [
  {
    src: "/assets/generated/gallery-false-ceiling.dim_800x600.jpg",
    title: "False Ceiling Design",
    category: "False Ceiling",
    description: "Modern POP false ceiling with LED cove lighting"
  },
  {
    src: "/assets/generated/gallery-modular.dim_800x600.jpg",
    title: "Modular Kitchen",
    category: "Modular",
    description: "Premium modular kitchen with dark blue palette and gold accents"
  },
  {
    src: "/assets/generated/gallery-electrical.dim_800x600.jpg",
    title: "Electrical Work",
    category: "Electrician",
    description: "Professional panel installation and cable management"
  },
  {
    src: "/assets/generated/gallery-painting.dim_800x600.jpg",
    title: "Interior Painting",
    category: "Painting",
    description: "Textured finish with premium paint on accent wall"
  },
  {
    src: "/assets/generated/hero-interior.dim_1600x900.jpg",
    title: "Living Room Interior",
    category: "False Ceiling",
    description: "Complete living room transformation with LED ceiling"
  },
  {
    src: "/assets/generated/gallery-modular.dim_800x600.jpg",
    title: "Wardrobe Design",
    category: "Carpenter",
    description: "Custom built-in wardrobes with premium finish"
  }
];
const categories = [
  "All",
  "False Ceiling",
  "Electrician",
  "Modular",
  "Painting",
  "Carpenter"
];
function GallerySection() {
  const [activeCategory, setActiveCategory] = reactExports.useState("All");
  const [lightboxItem, setLightboxItem] = reactExports.useState(null);
  const sectionRef = reactExports.useRef(null);
  const filtered = activeCategory === "All" ? galleryItems : galleryItems.filter((g) => g.category === activeCategory);
  reactExports.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const items = Array.from(
              entry.target.querySelectorAll(".gallery-item")
            );
            for (let i = 0; i < items.length; i++) {
              items[i].style.animationDelay = `${i * 0.1}s`;
              items[i].classList.add("animate-zoomIn");
            }
            observer.disconnect();
          }
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);
  reactExports.useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setLightboxItem(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "py-20 md:py-28", style: { backgroundColor: "#f5f7fa" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 md:px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "font-body text-sm font-semibold tracking-widest uppercase mb-3",
            style: { color: "#d4af37" },
            children: "Our Work"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "section-title mb-4 text-navy", children: "Project Gallery" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divider-gold mx-auto mb-5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "section-subtitle max-w-xl mx-auto", children: "A showcase of our finest work — from intricate false ceilings to complete interior transformations." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "flex flex-wrap justify-center gap-2 mb-10",
          "data-ocid": "gallery-filter",
          children: categories.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setActiveCategory(cat),
              "data-ocid": `gallery-filter-${cat.toLowerCase().replace(/\s+/g, "-")}`,
              className: `px-4 py-1.5 rounded-full text-sm font-body font-medium transition-smooth ${activeCategory === cat ? "text-white shadow-md" : "text-muted-foreground hover:text-foreground bg-card hover:bg-muted/60"}`,
              style: activeCategory === cat ? { backgroundColor: "#1e3a5f" } : {},
              children: cat
            },
            cat
          ))
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          ref: sectionRef,
          className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5",
          "data-ocid": "gallery-grid",
          children: filtered.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setLightboxItem(item),
              "data-ocid": `gallery-item-${i}`,
              className: "gallery-item relative overflow-hidden rounded-xl opacity-0 group text-left shadow-md hover:shadow-elevated transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-[4/3] overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: item.src,
                    alt: item.title,
                    className: "w-full h-full object-cover transition-all duration-500 group-hover:scale-110",
                    loading: "lazy"
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "inline-block text-xs font-body font-semibold px-2 py-0.5 rounded-full mb-2",
                        style: { backgroundColor: "#d4af37", color: "#1e3a5f" },
                        children: item.category
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-white text-base", children: item.title }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/70 text-xs mt-0.5 font-body", children: item.description })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-white/80 mb-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ZoomIn, { size: 18 }) })
                ] }) })
              ]
            },
            `${item.title}-${i}`
          ))
        }
      )
    ] }),
    lightboxItem && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "dialog",
      {
        open: true,
        className: "fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm animate-zoomIn w-full max-w-none m-0 border-0",
        "aria-label": lightboxItem.title,
        onClose: () => setLightboxItem(null),
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setLightboxItem(null),
              className: "absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-smooth",
              "aria-label": "Close lightbox",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 20 })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl w-full", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: lightboxItem.src,
                alt: lightboxItem.title,
                className: "w-full rounded-xl shadow-elevated"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-white text-xl", children: lightboxItem.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/65 text-sm mt-1 font-body", children: lightboxItem.description })
            ] })
          ] })
        ]
      }
    )
  ] });
}
export {
  GallerySection as default
};
