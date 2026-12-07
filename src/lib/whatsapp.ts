import { WHATSAPP_NUMBER } from './products';

export const formatINR = (value: number): string =>
  `₹${value.toLocaleString('en-IN')}`;

export const buildWhatsAppLink = (message: string): string =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const buildOrderMessage = (
  items: { id: string; name: string; size?: string; qty: number }[]
): string => {
  const lines = [
    "Hello Triple S War Board! I'd like to place an order:",
    '',
    ...items.map(
      (item, i) =>
        `${i + 1}. ${item.name} (ID: ${item.id})${item.size ? ` — Size: ${item.size}` : ''} x${item.qty}`
    ),
    '',
    'Please share payment and delivery details. Thank you!',
  ];
  return lines.join('\n');
};
