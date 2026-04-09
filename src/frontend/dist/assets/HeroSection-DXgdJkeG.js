import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports } from "./index-CmTP3393.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  [
    "path",
    {
      d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
      key: "1yiouv"
    }
  ],
  ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }]
];
const Award = createLucideIcon("award", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]];
const ChevronDown = createLucideIcon("chevron-down", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
];
const Clock = createLucideIcon("clock", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s"
    }
  ]
];
const Star = createLucideIcon("star", __iconNode);
const badges = [
  { icon: Clock, label: "8+ Years Experience" },
  { icon: Award, label: "500+ Projects Done" },
  { icon: Star, label: "100% Satisfaction" }
];
function HeroSection() {
  const headingRef = reactExports.useRef(null);
  const subRef = reactExports.useRef(null);
  const badgesRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const items = [headingRef.current, subRef.current, badgesRef.current];
    for (const [i, el] of items.entries()) {
      if (!el) continue;
      el.style.animationDelay = `${i * 0.18}s`;
      el.classList.add("animate-slideUp");
    }
  }, []);
  const scrollToServices = () => {
    var _a;
    (_a = document.getElementById("services")) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToContact = () => {
    var _a;
    (_a = document.getElementById("contact")) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative min-h-screen flex flex-col items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute inset-0 bg-cover bg-center bg-no-repeat",
        style: {
          backgroundImage: "url('/assets/generated/hero-interior.dim_1600x900.jpg')"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute inset-0",
        style: {
          background: "linear-gradient(135deg, rgba(30,58,95,0.88) 0%, rgba(15,34,64,0.75) 60%, rgba(0,0,0,0.5) 100%)"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute bottom-0 left-0 right-0 h-1",
        style: {
          background: "linear-gradient(90deg, transparent, #d4af37, transparent)"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 container mx-auto px-4 md:px-6 text-center py-24 pt-32", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 border border-white/20 backdrop-blur-sm animate-zoomIn",
          style: { backgroundColor: "rgba(212,175,55,0.15)" },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "w-1.5 h-1.5 rounded-full",
                style: { backgroundColor: "#d4af37" }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/90 text-xs font-body font-medium tracking-widest uppercase", children: "Bangalore's Premium Interior Contractor" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "h1",
        {
          ref: headingRef,
          className: "hero-text text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white mb-6 max-w-5xl mx-auto opacity-0",
          style: { lineHeight: "1.1" },
          children: [
            "Transform Your Space with",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gold-accent", style: { color: "#d4af37" }, children: "Expert Interior" }),
            " ",
            "Solutions"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          ref: subRef,
          className: "text-white/80 text-base md:text-xl font-body font-light mb-10 tracking-wide opacity-0",
          children: "False Ceiling  |  Electrician  |  Carpenter  |  Painting  |  Modular Work"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col sm:flex-row items-center justify-center gap-4 mb-14 animate-fadeIn",
          style: { animationDelay: "0.5s" },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: scrollToContact,
                "data-ocid": "hero-cta-quote",
                className: "btn-accent text-base px-8 py-4 rounded-xl shadow-gold font-semibold flex items-center gap-2",
                children: "Get Free Quote"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: "tel:6387392833",
                "data-ocid": "hero-cta-call",
                className: "btn-outline-light text-base px-8 py-4 rounded-xl flex items-center gap-2",
                children: "Call: 63873 92833"
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          ref: badgesRef,
          className: "flex flex-col sm:flex-row items-center justify-center gap-6 opacity-0",
          children: badges.map(({ icon: Icon, label }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-2 text-white/75 text-sm font-body",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 16, style: { color: "#d4af37" } }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: label })
              ]
            },
            label
          ))
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: scrollToServices,
        "aria-label": "Scroll to services",
        className: "absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/50 hover:text-white transition-smooth animate-bounce",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-body tracking-widest uppercase", children: "Explore" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 18 })
        ]
      }
    )
  ] });
}
export {
  HeroSection as default
};
