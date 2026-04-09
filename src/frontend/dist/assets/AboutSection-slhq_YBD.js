import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports } from "./index-CmTP3393.js";
import { C as CircleCheckBig } from "./circle-check-big-CGOKjB5b.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", key: "jecpp" }],
  ["rect", { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" }]
];
const Briefcase = createLucideIcon("briefcase", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M7 10v12", key: "1qc93n" }],
  [
    "path",
    {
      d: "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z",
      key: "emmmcr"
    }
  ]
];
const ThumbsUp = createLucideIcon("thumbs-up", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
];
const Users = createLucideIcon("users", __iconNode);
const stats = [
  { icon: Briefcase, value: "500+", label: "Projects Completed" },
  { icon: Users, value: "400+", label: "Happy Clients" },
  { icon: CircleCheckBig, value: "8+", label: "Years Experience" },
  { icon: ThumbsUp, value: "100%", label: "Satisfaction Rate" }
];
const qualities = [
  "Skilled and certified team of craftsmen",
  "Premium quality materials from top brands",
  "Affordable pricing with no hidden charges",
  "Timely project completion guaranteed",
  "Free site visit and detailed cost estimation",
  "Post-project support and warranty coverage"
];
function AboutSection() {
  const sectionRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const els = Array.from(
              entry.target.querySelectorAll(".about-animate")
            );
            for (let i = 0; i < els.length; i++) {
              els[i].style.animationDelay = `${i * 0.1}s`;
              els[i].classList.add("animate-slideUp");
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
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 md:py-28 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 md:px-6", ref: sectionRef, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-14", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: "font-body text-sm font-semibold tracking-widest uppercase mb-3",
          style: { color: "#d4af37" },
          children: "Our Story"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "section-title mb-4 text-navy about-animate opacity-0", children: "About Us" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divider-gold mx-auto mb-5" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-12 items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "about-animate opacity-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative rounded-2xl overflow-hidden shadow-elevated aspect-[4/3]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: "/assets/generated/hero-interior.dim_1600x900.jpg",
            alt: "Our interior work — false ceiling with LED lighting",
            className: "w-full h-full object-cover"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "absolute bottom-6 left-6 px-5 py-3 rounded-xl shadow-lg backdrop-blur-sm border border-white/20",
            style: { backgroundColor: "rgba(30,58,95,0.92)" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "font-display font-bold text-2xl",
                  style: { color: "#d4af37" },
                  children: "8+"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80 text-xs font-body", children: "Years of Excellence" })
            ]
          }
        )
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "about-animate opacity-0 mb-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-2xl md:text-3xl text-navy mb-4", children: "Transforming Homes Across Bangalore Since 2016" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground leading-relaxed mb-4", children: [
            "Home Interiors is a trusted interior contractor based in Ashwath Nagar, Thanisandra, Bengaluru. With over",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-navy font-semibold", children: "8 years of hands-on experience" }),
            ", we have successfully completed 500+ projects ranging from luxury residences to commercial spaces."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground leading-relaxed mb-6", children: [
            "Our skilled team of craftsmen specializes in false ceiling design, electrical installations, carpentry, painting, and modular work. We pride ourselves on delivering",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-navy font-semibold", children: "premium quality at affordable prices" }),
            ", always on time and within budget."
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 about-animate opacity-0", children: qualities.map((q) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "li",
          {
            className: "flex items-start gap-2.5 text-sm font-body text-foreground",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                CircleCheckBig,
                {
                  size: 16,
                  className: "flex-shrink-0 mt-0.5",
                  style: { color: "#d4af37" }
                }
              ),
              q
            ]
          },
          q
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => {
              var _a;
              return (_a = document.getElementById("contact")) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
            },
            "data-ocid": "about-cta-quote",
            className: "btn-primary text-sm px-7 py-3 rounded-xl shadow-md about-animate opacity-0",
            children: "Get Free Consultation"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-16", children: stats.map(({ icon: Icon, value, label }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "about-animate opacity-0 rounded-xl p-6 text-center border shadow-sm transition-smooth hover:shadow-md hover:-translate-y-1",
        style: {
          backgroundColor: "rgba(30,58,95,0.04)",
          borderColor: "rgba(30,58,95,0.10)",
          animationDelay: `${i * 0.08}s`
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Icon,
            {
              size: 24,
              className: "mx-auto mb-3",
              style: { color: "#d4af37" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-2xl md:text-3xl text-navy", children: value }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs md:text-sm font-body mt-1", children: label })
        ]
      },
      label
    )) })
  ] }) });
}
export {
  AboutSection as default
};
