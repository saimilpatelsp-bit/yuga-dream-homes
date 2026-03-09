import { MessageCircle } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/919737663396?text=Hi%20Yuga%20Realtors!%20I%27d%20like%20to%20know%20more%20about%20your%20properties.";

export default function WhatsAppFAB() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Inquire on WhatsApp"
      className="fixed bottom-6 right-6 z-50 md:hidden flex items-center gap-2 px-5 min-h-[48px] rounded-full shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
      style={{
        background: "hsl(142 70% 40%)",
        color: "hsl(0 0% 100%)",
        boxShadow: "0 6px 24px -4px hsl(142 70% 40% / 0.5)",
      }}
    >
      <MessageCircle size={20} />
      <span className="text-sm font-semibold tracking-wide">Inquire on WhatsApp</span>
    </a>
  );
}
