import { whatsappHref, site } from "@/lib/site";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`WhatsApp ${site.whatsappDisplay}`}
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(0,0,0,0.22)] transition hover:scale-105 hover:bg-[#1ebe57]"
    >
      <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
        <path
          fill="currentColor"
          d="M16.01 3C9.39 3 4 8.39 4 15.01c0 2.66.86 5.12 2.33 7.13L4.7 28.3l6.36-1.66A11.95 11.95 0 0 0 16 27c6.63 0 12.01-5.38 12.01-11.99C28.01 8.39 22.63 3 16.01 3zm6.62 17.08c-.27.76-1.58 1.4-2.22 1.49-.57.08-1.29.11-2.08-.13-.48-.14-1.1-.36-1.9-.7-3.34-1.45-5.51-4.8-5.68-5.02-.17-.22-1.38-1.84-1.38-3.51 0-1.67.87-2.49 1.18-2.83.31-.34.68-.42.91-.42h.65c.21 0 .49-.08.76.58.28.69.95 2.38 1.03 2.55.08.17.14.37.03.59-.11.22-.17.36-.33.55-.17.19-.35.42-.5.57-.17.17-.34.35-.15.68.19.34.85 1.4 1.83 2.27 1.26 1.12 2.32 1.47 2.65 1.63.34.17.53.14.73-.08.2-.22.84-.98 1.07-1.32.22-.34.45-.28.76-.17.31.11 1.97.93 2.31 1.1.34.17.56.25.64.39.08.14.08.81-.19 1.57z"
        />
      </svg>
    </a>
  );
}
