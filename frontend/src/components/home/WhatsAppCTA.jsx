import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import Button from '../ui/Button';
import { STORE } from '../../utils/constants';
import { buildGeneralWhatsAppUrl, defaultOrderMessage } from '../../utils/whatsapp';

export default function WhatsAppCTA() {
  return (
    <motion.section
      className="mt-16 overflow-hidden rounded-3xl bg-gradient-to-r from-[#25D366] to-emerald-600 px-6 py-10 text-white shadow-glow sm:px-10"
      initial={{ opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
    >
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
        <div className="flex-1">
          <h2 className="text-2xl font-bold sm:text-3xl">Order on WhatsApp — Fast & Easy</h2>
          <p className="mt-2 text-white/90">
            Send us your grocery list from any product page. We&apos;ll confirm availability and
            arrange pickup or local delivery for {STORE.name}.
          </p>
        </div>
        <Button
          as="a"
          variant="secondary"
          href={buildGeneralWhatsAppUrl(defaultOrderMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 border-white bg-white text-[#128C7E] hover:bg-emerald-50"
        >
          <MessageCircle className="h-5 w-5" aria-hidden />
          Start WhatsApp Chat
        </Button>
      </div>
    </motion.section>
  );
}
