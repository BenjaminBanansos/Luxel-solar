export const LUXEL_WHATSAPP_NUMBER = '919745122899';

export function getWhatsAppUrl(message: string): string {
  const cleanNumber = LUXEL_WHATSAPP_NUMBER.replace(/\D/g, '');
  const encodedText = encodeURIComponent(message);
  return `https://wa.me/${cleanNumber}?text=${encodedText}`;
}

export function openWhatsAppMessage(message: string): void {
  const url = getWhatsAppUrl(message);
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
