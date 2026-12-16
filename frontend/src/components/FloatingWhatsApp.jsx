import { SITE } from '../data/site';
import { WhatsAppBusinessIcon } from './BrandIcons';

export default function FloatingWhatsApp() {
  return (
    <a
      href={SITE.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Grexotix on WhatsApp Business"
      title="Chat on WhatsApp Business"
      className="fixed right-4 bottom-5 z-40 inline-flex h-13 w-13 items-center justify-center rounded-full bg-white shadow-[0_8px_28px_-4px_rgba(37,211,102,0.55)] ring-1 ring-[#25D366]/35 transition-transform duration-200 hover:-translate-y-0.5 hover:scale-105 sm:right-5 sm:h-14 sm:w-14"
    >
      <WhatsAppBusinessIcon className="h-9 w-9 sm:h-10 sm:w-10" />
    </a>
  );
}
