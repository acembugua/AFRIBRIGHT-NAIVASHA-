export default function StepDetails({ order, update }) {
  return (
    <div>
      <p className="font-display text-lg font-semibold text-navy-950">
        Customer Details
      </p>
      <p className="mt-1 text-sm text-navy-700/70">
        So AFRIBRIGHT knows who to deliver to.
      </p>

      <div className="mt-6 space-y-5">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-navy-950">
            Full Name
          </label>
          <input
            id="name"
            type="text"
            value={order.name}
            onChange={(e) => update({ name: e.target.value })}
            placeholder="Jane Wanjiru"
            className="w-full rounded-lg border border-navy-950/15 bg-white px-4 py-3.5 text-sm text-navy-950 outline-none placeholder:text-navy-700/30 focus:border-azure-500"
          />
        </div>

        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-navy-950">
            Phone Number
          </label>
          <input
            id="phone"
            type="tel"
            value={order.phone}
            onChange={(e) => update({ phone: e.target.value })}
            placeholder="07XX XXX XXX"
            className="w-full rounded-lg border border-navy-950/15 bg-white px-4 py-3.5 text-sm text-navy-950 outline-none placeholder:text-navy-700/30 focus:border-azure-500"
          />
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-navy-950">
            Email <span className="text-navy-700/40">(optional)</span>
          </label>
          <input
            id="email"
            type="email"
            value={order.email}
            onChange={(e) => update({ email: e.target.value })}
            placeholder="you@example.com"
            className="w-full rounded-lg border border-navy-950/15 bg-white px-4 py-3.5 text-sm text-navy-950 outline-none placeholder:text-navy-700/30 focus:border-azure-500"
          />
        </div>
      </div>
    </div>
  );
}
