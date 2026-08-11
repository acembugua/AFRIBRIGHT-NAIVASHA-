import { useState } from "react";
import { MapPin, LocateFixed, Check, RotateCcw } from "lucide-react";

export default function StepDelivery({ order, update }) {
  const [status, setStatus] = useState("idle"); // idle | requesting | success | error
  const [errorMessage, setErrorMessage] = useState("");

  const handleShareLocation = () => {
    if (typeof window !== "undefined" && window.isSecureContext === false) {
      setStatus("error");
      setErrorMessage(
        "Location only works over a secure (https) connection. Add a note below for now."
      );
      return;
    }

    if (!("geolocation" in navigator)) {
      setStatus("error");
      setErrorMessage(
        "Location isn't available on this browser. Add a note below instead."
      );
      return;
    }

    setStatus("requesting");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const mapsLink = `https://www.google.com/maps?q=${latitude},${longitude}`;
        update({ latitude, longitude, mapsLink });
        setStatus("success");
      },
      (err) => {
        setStatus("error");
        if (err.code === err.PERMISSION_DENIED) {
          setErrorMessage(
            "Location access was denied. Allow location for this site in your browser settings, or add a note below."
          );
        } else if (err.code === err.TIMEOUT) {
          setErrorMessage(
            "Getting your location took too long. Try again, or add a note below."
          );
        } else {
          setErrorMessage(
            "Couldn't get your location right now. Try again, or add a note below."
          );
        }
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 }
    );
  };

  const handleReset = () => {
    update({ latitude: "", longitude: "", mapsLink: "" });
    setStatus("idle");
  };

  return (
    <div>
      <p className="font-display text-lg font-semibold text-navy-950">
        Delivery Location
      </p>
      <p className="mt-1 text-sm text-navy-700/70">
        Share your location so AFRIBRIGHT knows exactly where to deliver.
      </p>

      <div className="mt-6">
        {order.mapsLink ? (
          <div className="rounded-xl border border-lime-500 bg-lime-500/10 px-5 py-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-lime-500/20 text-lime-600">
                <Check className="h-4.5 w-4.5" strokeWidth={2} />
              </span>
              <div className="min-w-0">
                <p className="font-display text-sm font-semibold text-navy-950">
                  Location shared
                </p>
                <a
                  href={order.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block truncate text-xs text-azure-500 hover:underline"
                >
                  View on Google Maps
                </a>
              </div>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="mt-4 flex items-center gap-1.5 text-xs font-medium text-navy-700/60 hover:text-navy-950"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Share a different location
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={handleShareLocation}
            disabled={status === "requesting"}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy-950 px-6 py-4 font-display text-sm font-semibold text-mist transition-transform duration-300 hover:bg-navy-800 active:scale-[0.98] disabled:opacity-60"
          >
            <LocateFixed className="h-4.5 w-4.5" strokeWidth={2} />
            {status === "requesting" ? "Getting your location..." : "Share My Location"}
          </button>
        )}

        {status === "error" && (
          <p className="mt-3 flex items-start gap-1.5 text-sm text-red-600">
            <MapPin className="mt-0.5 h-3.5 w-3.5 flex-none" />
            {errorMessage}
          </p>
        )}
      </div>

      <div className="mt-6">
        <label
          htmlFor="locationNotes"
          className="mb-1.5 block text-sm font-medium text-navy-950"
        >
          Additional Location Notes{" "}
          <span className="text-navy-700/40">
            {order.mapsLink ? "(optional)" : "(use this if location can't be shared)"}
          </span>
        </label>
        <textarea
          id="locationNotes"
          rows={3}
          value={order.locationNotes}
          onChange={(e) => update({ locationNotes: e.target.value })}
          placeholder="Gate code, landmark, area name, or directions..."
          className="w-full resize-none rounded-lg border border-navy-950/15 bg-white px-4 py-3.5 text-sm text-navy-950 outline-none placeholder:text-navy-700/30 focus:border-azure-500"
        />
      </div>
    </div>
  );
}
