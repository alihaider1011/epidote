import { WHATSAPP_NUMBER } from "./config";

export function getProductWhatsAppUrl(productName: string): string {
  const message = `Hi Epidote! I'm interested in ordering "${productName}". Could you please share pricing, fabric options, and availability?`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function getGeneralWhatsAppUrl(): string {
  const message = `Hi Epidote! I'd love to learn more about your collection and place a custom order.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
