import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "../../../utils/whatsapp";

function Row({ label, value, href }) {
  if (!value) return null;
  return (
    <div className="flex items-start justify-between gap-4 border-b border-navy-950/10 py-3 last:border-0">
      <span className="text-sm text-navy-700/60">{label}</span>
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-right text-sm font-medium text-azure-500 hover:underline"
        >
          {value}
        </a>
      ) : (
        <span className="text-right text-sm font-medium text-navy-950">{value}</span>
      )}
    </div>
  );
}

export default function StepConfirm({ order }) {
  const scheduleValue =
    order.deliveryOption === "asap"
      ? "ASAP"
      : [order.date, order.time].filter(Boolean).join(" at ") || "Not set";

  return (
    <div>
      <p className="font-display text-lg font-semibold text-navy-950">
        Review Your Order
      </p>
      <p className="mt-1 text-sm text-navy-700/70">
        Check the details below, then send your order to AFRIBRIGHT on
        WhatsApp.
      </p>

      <div className="mt-6 rounded-xl bg-white px-5 py-2">
        <Row label="Product" value={order.productName} />
        <Row label="Quantity" value={order.quantity} />
        <Row label="Delivery Location" value={order.mapsLink ? "View on Google Maps" : ""} href={order.mapsLink} />
        <Row label="Location Notes" value={order.locationNotes} />
        <Row label="Delivery Time" value={scheduleValue} />
        <Row label="Name" value={order.name} />
        <Row label="Phone" value={order.phone} />
        <Row label="Email" value={order.email} />
        <Row label="Payment" value={order.paymentMethod} />
      </div>

      {order.mpesaConfirmation && (
        <div className="mt-4 rounded-xl bg-white px-5 py-4">
          <p className="text-xs text-navy-700/50">M-Pesa Confirmation</p>
          <p className="mt-1.5 whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-navy-950">
            {order.mpesaConfirmation}
          </p>
        </div>
      )}

      <a
        href={buildWhatsAppLink(order)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-lime-500 px-6 py-4 font-display text-sm font-semibold text-ink shadow-glow transition-transform duration-300 hover:bg-lime-400 active:scale-[0.98]"
      >
        <MessageCircle className="h-4 w-4" strokeWidth={2} />
        Order via WhatsApp
      </a>
      <p className="mt-3 text-center text-xs text-navy-700/50">
        AFRIBRIGHT will confirm your order and total cost on WhatsApp.
      </p>
    </div>
  );
}
