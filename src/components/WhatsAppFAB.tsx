import { MessageCircle } from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/919737663396?text=" +
  encodeURIComponent("Hi Yuga Realtors! I'd like to inquire about your properties.");

export default function WhatsAppFAB() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Inquire on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 shadow-lg transition-all duration-300 hover:scale-105 md:hidden"
      style={{
        background: "hsl(142 70% 40%)",
        color: "hsl(0 0% 100%)",
        padding: "14px 20px",
        borderRadius: "9999px",
      }}
    >
      <MessageCircle size={20} />
      <span className="text-sm font-semibold tracking-wide">Inquire on WhatsApp</span>
    </a>
  );
}
