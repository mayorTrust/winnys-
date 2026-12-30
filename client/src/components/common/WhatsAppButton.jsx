import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

export function WhatsAppFloatingButton() {
  const url = buildWhatsAppUrl({ service: 'general' });

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with WINNYS on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-winnys-border bg-white px-4 py-3 text-sm font-semibold text-winnys-charcoal shadow-elevated transition-all duration-200 hover:-translate-y-0.5 hover:border-winnys-red/30 hover:text-winnys-red focus:outline-none focus-visible:ring-2 focus-visible:ring-winnys-red"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-winnys-red text-white">
        <MessageCircle className="h-4 w-4" />
      </span>
      <span className="hidden sm:inline">WhatsApp WINNYS</span>
    </a>
  );
}

export function WhatsAppActionLink({
  service = 'general',
  customMessage = '',
  label = 'Chat on WhatsApp',
  className = '',
}) {
  const url = buildWhatsAppUrl({ service, customMessage });
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full border border-winnys-border bg-white px-5 py-2.5 text-sm font-semibold text-winnys-charcoal transition-all duration-200 hover:border-winnys-red hover:text-winnys-red ${className}`}
    >
      <MessageCircle className="h-4 w-4 text-winnys-red" />
      <span>{label}</span>
    </a>
  );
}
