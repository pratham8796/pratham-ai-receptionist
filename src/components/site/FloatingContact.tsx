import { Phone } from "lucide-react";

const base = "flex h-14 w-14 items-center justify-center rounded-full shadow-lg transition hover:scale-110 outline-hidden focus-visible:ring-3 focus-visible:ring-ring";

/** Sits bottom-left so it never covers the chat button on the right. */
export function FloatingContact({ phone, whatsapp }: { phone: string; whatsapp: string }) {
  return (
    <div className="fixed bottom-4 left-4 z-40 flex flex-col gap-3">
      <a href={`tel:${phone}`} aria-label="Call Pratham AI" className={`${base} bg-glow text-primary-foreground`}><Phone className="h-6 w-6" /></a>
      <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className={`${base} bg-whatsapp text-background shadow-[0_0_30px_-6px_var(--whatsapp)]`}>
        <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current" aria-hidden><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.2.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 2.9 2.9 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.6 11.6 0 0 0 4.5 3.9c1.7.7 2.3.8 3.1.7a2.7 2.7 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .2-1.2c-.1-.1-.3-.2-.5-.3Z" /></svg>
      </a>
    </div>
  );
}
