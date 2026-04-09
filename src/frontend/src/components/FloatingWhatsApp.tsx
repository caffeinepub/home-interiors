import { MessageCircle, X } from "lucide-react";
import { useEffect, useState } from "react";

export default function FloatingWhatsApp() {
  const [visible] = useState(true);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show tooltip hint after 4s
    const t2 = setTimeout(() => setShowTooltip(true), 4500);
    const t3 = setTimeout(() => setShowTooltip(false), 8000);
    return () => {
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2 transition-all duration-500 ${
        visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      {/* Tooltip */}
      {showTooltip && (
        <div
          className="flex items-center gap-2 bg-card text-foreground text-sm px-4 py-2 rounded-xl shadow-lg border border-border animate-slideInRight"
          style={{ maxWidth: "180px" }}
        >
          <span className="font-body font-medium">Chat on WhatsApp!</span>
          <button
            onClick={() => setShowTooltip(false)}
            type="button"
            className="text-muted-foreground hover:text-foreground transition-smooth flex-shrink-0"
            aria-label="Dismiss"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/916387392833?text=Hello%2C%20I%20am%20interested%20in%20your%20interior%20services.%20Please%20provide%20more%20details."
        target="_blank"
        rel="noopener noreferrer"
        data-ocid="floating-whatsapp-btn"
        aria-label="Chat with us on WhatsApp"
        className="flex items-center justify-center w-14 h-14 rounded-full shadow-gold transition-smooth hover:scale-110 active:scale-95 relative"
        style={{ backgroundColor: "#25D366" }}
      >
        {/* Pulse ring */}
        <span
          className="absolute inset-0 rounded-full animate-ping opacity-25"
          style={{ backgroundColor: "#25D366" }}
        />
        <MessageCircle
          size={26}
          className="text-white relative z-10"
          fill="white"
        />
      </a>
    </div>
  );
}
