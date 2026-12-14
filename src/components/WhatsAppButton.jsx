import { MessageCircle } from "lucide-react";
import { site } from "../data/portfolio";

export default function WhatsAppButton() {
  if (!site.links.whatsapp) return null;

  return (
    <a
      href={site.links.whatsapp}
      aria-label="Chat on WhatsApp"
      className="fixed right-5 bottom-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#3d2b1f] text-[#faf7f2] shadow-lg shadow-[#3d2b1f]/25 transition-all hover:scale-105 hover:bg-[#c49a6c] md:right-8 md:bottom-8"
    >
      <MessageCircle size={26} />
    </a>
  );
}
