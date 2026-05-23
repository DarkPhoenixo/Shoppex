import { STORE } from './constants';

export const buildProductWhatsAppUrl = (product) => {
  const message = `Hello ${STORE.name}, I want to order ${product.name} (${formatInlinePrice(product.price)} ${product.unit}). Please confirm availability.`;
  return buildWhatsAppUrl(message);
};

export const buildGeneralWhatsAppUrl = (message) => buildWhatsAppUrl(message);

const formatInlinePrice = (price) => `₹${price}`;

const buildWhatsAppUrl = (message) => {
  const phone = STORE.whatsapp.replace(/\D/g, '');
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${encoded}`;
};

export const defaultOrderMessage = `Hello ${STORE.name}, I would like to place an order. Please share today's availability.`;
