import { BUSINESS_INFO } from '../config/businessConfig';

const SERVICE_MESSAGES = {
  general: 'Hello WINNYS, I would like to make an enquiry regarding your services at Winnys Plaza, Magbon.',
  mart: 'Hello Winnys Mart, I would like to enquire about supermarket product availability and shopping.',
  meals: "Hello Winny's Meals, I would like to ask about today's menu and food ordering.",
  catering: "Hello Winny's Meals Catering, I would like to request information about catering / bulk soup services.",
  delivery: 'Hello WINNYS, I would like to confirm delivery availability and fees around the Magbon / Oko-Afo axis.',
  support: 'Hello WINNYS Customer Support, I need assistance with an enquiry or order.',
};

/**
 * Returns the verified WhatsApp number for a given service if configured in env.
 * Never fabricates phone numbers.
 */
export function getWhatsAppNumber(service = 'general') {
  const { whatsappMart, whatsappMeals, whatsappCatering } = BUSINESS_INFO.contacts;
  if (service === 'meals') return whatsappMeals || whatsappMart || '';
  if (service === 'catering') return whatsappCatering || whatsappMeals || whatsappMart || '';
  return whatsappMart || whatsappMeals || '';
}

export function buildWhatsAppUrl({ service = 'general', customMessage = '' } = {}) {
  const text = customMessage.trim() || SERVICE_MESSAGES[service] || SERVICE_MESSAGES.general;
  const phone = getWhatsAppNumber(service);
  if (phone) {
    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  }
  // Standard official WhatsApp share link when business number awaits management configuration
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export function isWhatsAppNumberConfigured(service = 'general') {
  return Boolean(getWhatsAppNumber(service));
}
