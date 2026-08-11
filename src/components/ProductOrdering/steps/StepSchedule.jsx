export default function StepSchedule({ order, update }) {
  return (
    <div>
      <p className="font-display text-lg font-semibold text-navy-950">
        Delivery Time
      </p>
      <p className="mt-1 text-sm text-navy-700/70">
        Choose when you'd like your water to arrive.
      </p>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
        <button
          type="button"
          onClick={() => update({ deliveryOption: "asap" })}
          className={`rounded-xl border px-4 py-4 text-left transition-all duration-300 ${
            order.deliveryOption === "asap"
              ? "border-lime-500 bg-lime-500/10"
              : "border-navy-950/15 hover:border-navy-950/30"
          }`}
        >
          <p className="font-display text-sm font-semibold text-navy-950">ASAP</p>
          <p className="mt-1 text-xs text-navy-700/60">Soonest available delivery</p>
        </button>
        <button
          type="button"
          onClick={() => update({ deliveryOption: "scheduled" })}
          className={`rounded-xl border px-4 py-4 text-left transition-all duration-300 ${
            order.deliveryOption === "scheduled"
              ? "border-lime-500 bg-lime-500/10"
              : "border-navy-950/15 hover:border-navy-950/30"
          }`}
        >
          <p className="font-display text-sm font-semibold text-navy-950">Scheduled</p>
          <p className="mt-1 text-xs text-navy-700/60">Pick a date and time</p>
        </button>
      </div>

      {order.deliveryOption === "scheduled" && (
        <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4">
          <div>
            <label htmlFor="date" className="mb-1.5 block text-sm font-medium text-navy-950">
              Preferred Date
            </label>
            <input
              id="date"
              type="date"
              value={order.date}
              onChange={(e) => update({ date: e.target.value })}
              className="w-full rounded-lg border border-navy-950/15 bg-white px-4 py-3.5 text-sm text-navy-950 outline-none focus:border-azure-500"
            />
          </div>
          <div>
            <label htmlFor="time" className="mb-1.5 block text-sm font-medium text-navy-950">
              Preferred Time <span className="text-navy-700/40">(optional)</span>
            </label>
            <input
              id="time"
              type="time"
              value={order.time}
              onChange={(e) => update({ time: e.target.value })}
              className="w-full rounded-lg border border-navy-950/15 bg-white px-4 py-3.5 text-sm text-navy-950 outline-none focus:border-azure-500"
            />
          </div>
        </div>
      )}
    </div>
  );
}
