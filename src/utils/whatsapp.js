import { contact } from "../data/navigation";

const PLACEHOLDER_MARKER = "REPLACE_WITH_CONFIRMED";

/**
 * WhatsApp support on the official number has not been confirmed yet
 * (see data/navigation.js). Until AFRIBRIGHT confirms it, fall back to
 * the official phone number so the ordering flow still works end to end.
 * Swap contact.whatsapp for a confirmed number and this fallback stops
 * being used automatically.
 */
function resolveWhatsAppNumber() {
  const candidate = contact.whatsapp?.includes(PLACEHOLDER_MARKER)
    ? contact.phone
    : contact.whatsapp;
  // wa.me needs digits only, in international format without the leading 0.
  const digits = candidate.replace(/\D/g, "");
  return digits.startsWith("0") ? `254${digits.slice(1)}` : digits;
}

/**
 * Builds the WhatsApp order message from live order state.
 * Optional/empty fields are omitted entirely rather than shown as blank.
 */
export function buildOrderMessage(order) {
  const lines = ["Hello AFRIBRIGHT,", "I would like to place an order.", ""];

  lines.push("Order Details:");
  if (order.productName) lines.push(`• Product: ${order.productName}`);
  if (order.quantity) lines.push(`• Quantity: ${order.quantity}`);
  if (order.mapsLink) lines.push(`• Delivery Location: ${order.mapsLink}`);
  if (order.locationNotes)
    lines.push(`• Location Notes: ${order.locationNotes}`);
  if (order.deliveryOption === "asap") {
    lines.push("• Preferred Delivery: ASAP");
  } else if (order.deliveryOption === "scheduled" && (order.date || order.time)) {
    const when = [order.date, order.time].filter(Boolean).join(" ");
    lines.push(`• Preferred Delivery: Scheduled — ${when}`);
  }

  lines.push("", "Customer Details:");
  if (order.name) lines.push(`• Name: ${order.name}`);
  if (order.phone) lines.push(`• Phone: ${order.phone}`);
  if (order.email) lines.push(`• Email: ${order.email}`);
  if (order.paymentMethod) lines.push(`• Preferred Payment: ${order.paymentMethod}`);
  if (order.mpesaConfirmation)
    lines.push(`• M-Pesa Confirmation: ${order.mpesaConfirmation}`);

  lines.push("", "Please confirm my order and the total cost.", "Thank you.");

  return lines.join("\n");
}

export function buildWhatsAppLink(order) {
  const number = resolveWhatsAppNumber();
  const message = buildOrderMessage(order);
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
