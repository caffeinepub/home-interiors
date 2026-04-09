import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, P as Phone, M as MapPin } from "./index-CmTP3393.js";
import { C as CircleCheckBig } from "./circle-check-big-CGOKjB5b.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
];
const CircleAlert = createLucideIcon("circle-alert", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }]
];
const MessageSquare = createLucideIcon("message-square", __iconNode$1);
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
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
];
const Send = createLucideIcon("send", __iconNode);
const PHONE = "6387392833";
const ADDRESS = "Ashwath Nagar, Thanisandra, Bengaluru, Geddalahalli, Karnataka 560077";
const MAP_EMBED = "https://maps.google.com/maps?q=Ashwath+Nagar,+Thanisandra,+Bengaluru,+Karnataka+560077&t=&z=15&ie=UTF8&iwloc=&output=embed";
function ContactSection() {
  const [form, setForm] = reactExports.useState({
    name: "",
    email: "",
    mobile: "",
    workDetails: ""
  });
  const [status, setStatus] = reactExports.useState("idle");
  const sectionRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const els = Array.from(
              entry.target.querySelectorAll(".contact-animate")
            );
            for (let i = 0; i < els.length; i++) {
              els[i].style.animationDelay = `${i * 0.12}s`;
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
  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.mobile || !form.workDetails) return;
    setStatus("loading");
    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      setStatus("success");
      setForm({ name: "", email: "", mobile: "", workDetails: "" });
      setTimeout(() => setStatus("idle"), 5e3);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4e3);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "section",
    {
      className: "py-20 md:py-28",
      style: {
        background: "linear-gradient(180deg, #f5f7fa 0%, #eef1f6 100%)"
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 md:px-6", ref: sectionRef, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-14", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "font-body text-sm font-semibold tracking-widest uppercase mb-3",
              style: { color: "#d4af37" },
              children: "Let's Work Together"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "section-title mb-4 text-navy contact-animate opacity-0", children: "Contact Us" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divider-gold mx-auto mb-5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "section-subtitle max-w-xl mx-auto", children: "Get a free site visit and detailed estimate. We respond within 24 hours." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-14", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 contact-animate opacity-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl p-6 shadow-md border border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-lg text-navy mb-5", children: "Get in Touch" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "a",
                {
                  href: `tel:${PHONE}`,
                  "data-ocid": "contact-phone",
                  className: "flex items-center gap-4 p-4 rounded-xl mb-3 transition-smooth hover:shadow-sm group",
                  style: { backgroundColor: "rgba(30,58,95,0.04)" },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0",
                        style: { backgroundColor: "rgba(30,58,95,0.1)" },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { size: 18, style: { color: "#1e3a5f" } })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body font-medium text-muted-foreground mb-0.5", children: "Phone" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-body font-semibold text-navy group-hover:underline", children: [
                        "+91 ",
                        PHONE
                      ] })
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "a",
                {
                  href: `https://wa.me/91${PHONE}?text=Hello%2C%20I%20would%20like%20a%20free%20quote%20for%20interior%20work.`,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  "data-ocid": "contact-whatsapp",
                  className: "flex items-center gap-4 p-4 rounded-xl mb-3 transition-smooth hover:shadow-sm group",
                  style: { backgroundColor: "rgba(37,211,102,0.06)" },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0",
                        style: { backgroundColor: "rgba(37,211,102,0.12)" },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { size: 18, style: { color: "#25D366" } })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body font-medium text-muted-foreground mb-0.5", children: "WhatsApp" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body font-semibold text-navy group-hover:underline", children: "Chat with us instantly" })
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-start gap-4 p-4 rounded-xl",
                  style: { backgroundColor: "rgba(30,58,95,0.04)" },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0",
                        style: { backgroundColor: "rgba(30,58,95,0.1)" },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 18, style: { color: "#1e3a5f" } })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body font-medium text-muted-foreground mb-0.5", children: "Address" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-foreground leading-relaxed", children: ADDRESS })
                    ] })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-2xl overflow-hidden shadow-md border border-border aspect-video", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "iframe",
              {
                title: "Office Location Map",
                src: MAP_EMBED,
                width: "100%",
                height: "100%",
                style: { border: 0 },
                allowFullScreen: true,
                loading: "lazy",
                referrerPolicy: "no-referrer-when-downgrade"
              }
            ) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "contact-animate opacity-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl p-6 md:p-8 shadow-md border border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-lg text-navy mb-1", children: "Request a Free Quote" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6", children: "Fill in your details and we'll call you back within 24 hours." }),
            status === "success" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center gap-3 p-4 rounded-xl mb-6 text-sm font-body animate-fadeIn",
                style: {
                  backgroundColor: "rgba(22,163,74,0.08)",
                  border: "1px solid rgba(22,163,74,0.2)"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { size: 18, style: { color: "#16a34a" } }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: "Thank you! We'll get back to you within 24 hours." })
                ]
              }
            ),
            status === "error" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center gap-3 p-4 rounded-xl mb-6 text-sm font-body animate-fadeIn",
                style: {
                  backgroundColor: "rgba(220,38,38,0.08)",
                  border: "1px solid rgba(220,38,38,0.2)"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 18, style: { color: "#dc2626" } }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: "Something went wrong. Please call us directly." })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "form",
              {
                onSubmit: handleSubmit,
                className: "space-y-4",
                "data-ocid": "contact-form",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "label",
                      {
                        htmlFor: "name",
                        className: "block text-sm font-body font-medium text-foreground mb-1.5",
                        children: [
                          "Full Name ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#d4af37" }, children: "*" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        id: "name",
                        name: "name",
                        type: "text",
                        required: true,
                        value: form.name,
                        onChange: handleChange,
                        placeholder: "Your full name",
                        "data-ocid": "contact-input-name",
                        className: "w-full px-4 py-3 rounded-xl border border-input bg-background font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition-smooth"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "label",
                        {
                          htmlFor: "mobile",
                          className: "block text-sm font-body font-medium text-foreground mb-1.5",
                          children: [
                            "Mobile Number ",
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#d4af37" }, children: "*" })
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "input",
                        {
                          id: "mobile",
                          name: "mobile",
                          type: "tel",
                          required: true,
                          value: form.mobile,
                          onChange: handleChange,
                          placeholder: "+91 XXXXX XXXXX",
                          "data-ocid": "contact-input-mobile",
                          className: "w-full px-4 py-3 rounded-xl border border-input bg-background font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition-smooth"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "label",
                        {
                          htmlFor: "email",
                          className: "block text-sm font-body font-medium text-foreground mb-1.5",
                          children: "Email Address"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "input",
                        {
                          id: "email",
                          name: "email",
                          type: "email",
                          value: form.email,
                          onChange: handleChange,
                          placeholder: "you@example.com",
                          "data-ocid": "contact-input-email",
                          className: "w-full px-4 py-3 rounded-xl border border-input bg-background font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition-smooth"
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "label",
                      {
                        htmlFor: "workDetails",
                        className: "block text-sm font-body font-medium text-foreground mb-1.5",
                        children: [
                          "Work Details ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#d4af37" }, children: "*" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "textarea",
                      {
                        id: "workDetails",
                        name: "workDetails",
                        required: true,
                        rows: 4,
                        value: form.workDetails,
                        onChange: handleChange,
                        placeholder: "Describe the work you need — e.g. false ceiling in 2BHK, 1000 sqft living room...",
                        "data-ocid": "contact-input-work-details",
                        className: "w-full px-4 py-3 rounded-xl border border-input bg-background font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition-smooth resize-none"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "submit",
                      disabled: status === "loading",
                      "data-ocid": "contact-submit",
                      className: "w-full py-3.5 rounded-xl font-body font-semibold text-sm flex items-center justify-center gap-2 transition-smooth disabled:opacity-70 disabled:cursor-not-allowed",
                      style: { backgroundColor: "#1e3a5f", color: "#ffffff" },
                      children: status === "loading" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" }),
                        "Sending..."
                      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { size: 16 }),
                        "Send Request"
                      ] })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-xs font-body text-muted-foreground mt-3", children: [
                    "Or call us directly at",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "a",
                      {
                        href: `tel:${PHONE}`,
                        className: "font-semibold hover:underline",
                        style: { color: "#d4af37" },
                        children: [
                          "+91 ",
                          PHONE
                        ]
                      }
                    )
                  ] })
                ]
              }
            )
          ] }) })
        ] })
      ] })
    }
  );
}
export {
  ContactSection as default
};
