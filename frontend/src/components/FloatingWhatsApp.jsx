import { SITE } from '../data/site';
import { WhatsAppGlyphIcon } from './BrandIcons';

export default function FloatingWhatsApp() {
  return (
    <a
      href={SITE.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Grexotix on WhatsApp"
      title="Chat with Grexotix on WhatsApp"
      className="fixed bottom-5 left-4 z-40 inline-flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-md transition-colors duration-200 hover:bg-[#1EBE5A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] sm:bottom-6 sm:left-5 sm:h-14 sm:w-14"
    >
      <WhatsAppGlyphIcon className="h-7 w-7 sm:h-7.5 sm:w-7.5" />
    </a>
  );
}
