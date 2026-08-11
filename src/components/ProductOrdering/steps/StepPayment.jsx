import { useState } from "react";
import { Smartphone, Copy, Check } from "lucide-react";
import { mpesaNumber } from "../../../data/payment";

export default function StepPayment({ order, update }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(mpesaNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard access can fail silently in some browsers; the number
      // is already shown on screen for the customer to copy manually.
    }
  };

  return (
    <div>
      <p className="font-display text-lg font-semibold text-navy-950">
        Payment
      </p>
      <p className="mt-1 text-sm text-navy-700/70">
        Pay via M-PESA, then paste your confirmation message below.
      </p>

      <div className="mt-6 flex items-center justify-between rounded-xl bg-white px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-lime-500/15 text-lime-600">
            <Smartphone className="h-4.5 w-4.5" strokeWidth={1.75} />
          </span>
          <div>
            <p className="text-xs text-navy-700/50">Send M-PESA payment to</p>
            <p className="font-mono text-base font-semibold tracking-wide text-navy-950">
              {mpesaNumber}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center gap-1.5 rounded-full border border-navy-950/15 px-3.5 py-2 text-xs font-medium text-navy-950 transition-colors hover:border-navy-950/30"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-lime-600" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              Copy
            </>
          )}
        </button>
      </div>

      <div className="mt-5">
        <label
          htmlFor="mpesaConfirmation"
          className="mb-1.5 block text-sm font-medium text-navy-950"
        >
          ENTER YOUR M-PESA CONFIRMATION MESSAGE
        </label>
        <textarea
          id="mpesaConfirmation"
          rows={4}
          value={order.mpesaConfirmation}
          onChange={(e) => update({ mpesaConfirmation: e.target.value })}
          placeholder="Paste the full M-PESA message you received after paying..."
          className="w-full resize-none rounded-lg border border-navy-950/15 bg-white px-4 py-3 font-mono text-xs leading-relaxed text-navy-950 outline-none placeholder:font-body placeholder:text-sm placeholder:text-navy-700/30 focus:border-azure-500"
        />
        <p className="mt-2 text-xs text-navy-700/50">
          This confirms your payment and is sent to AFRIBRIGHT along with
          your order.
        </p>
      </div>
    </div>
  );
}
