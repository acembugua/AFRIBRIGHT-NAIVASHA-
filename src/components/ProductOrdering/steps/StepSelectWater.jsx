import { useState, useEffect } from "react";
import { Minus, Plus } from "lucide-react";
import { products } from "../../../data/products";

// Individual bottle images aren't available yet, so size differences are
// communicated with a scale multiplier on the shared lineup image. Once
// per-size photos exist (see data/products.js), each entry's own image
// takes over automatically and this can be simplified.
const SCALE_BY_INDEX = [0.55, 0.68, 0.82, 0.93, 1];

export default function StepSelectWater({ order, update }) {
  const [quantity, setQuantity] = useState(order.quantity || 1);
  const activeIndex = Math.max(
    products.findIndex((p) => p.id === order.productId),
    0
  );
  const active = products[activeIndex];

  useEffect(() => {
    update({ quantity });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quantity]);

  const selectProduct = (product) => {
    update({ productId: product.id, productName: product.name });
  };

  return (
    <div>
      <p className="font-display text-lg font-semibold text-navy-950">
        Select Your Water
      </p>
      <p className="mt-1 text-sm text-navy-700/70">
        From small to large, choose the size you need.
      </p>

      <div className="mt-8 flex items-center justify-center rounded-2xl bg-white py-10">
        {active ? (
          <img
            key={active.id}
            src={active.image}
            alt={`AFRIBRIGHT ${active.name}`}
            className="h-40 w-auto object-contain transition-all duration-500 sm:h-52"
            style={{ transform: `scale(${SCALE_BY_INDEX[activeIndex]})` }}
          />
        ) : (
          <p className="text-sm text-navy-700/40">Choose a size below</p>
        )}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
        {products.map((product, i) => {
          const isActive = product.id === order.productId;
          return (
            <button
              key={product.id}
              type="button"
              onClick={() => selectProduct(product)}
              className={`flex flex-col items-center gap-2 rounded-xl border px-2 py-5 transition-all duration-300 ${
                isActive
                  ? "border-lime-500 bg-lime-500/10"
                  : "border-navy-950/10 hover:border-navy-950/30"
              }`}
            >
              <img
                src={product.image}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="h-10 w-auto object-contain"
                style={{ transform: `scale(${SCALE_BY_INDEX[i]})` }}
              />
              <span className="font-display text-xs font-semibold text-navy-950">
                {product.size}
              </span>
              <span className="font-mono text-[11px] text-navy-700/50">
                {product.price ? `KSh ${product.price}` : "Price TBC"}
              </span>
            </button>
          );
        })}
      </div>

      {active && (
        <div className="mt-8 flex flex-col gap-4 rounded-xl bg-white px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-sm font-semibold text-navy-950">
              {active.name}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-navy-700/60">{active.description}</p>
          </div>
          <div className="flex items-center gap-4 self-start sm:self-auto">
            <button
              type="button"
              aria-label="Decrease quantity"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-navy-950/15 text-navy-950 hover:border-navy-950/40"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="w-6 text-center font-display text-base font-semibold text-navy-950">
              {quantity}
            </span>
            <button
              type="button"
              aria-label="Increase quantity"
              onClick={() => setQuantity((q) => q + 1)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-navy-950/15 text-navy-950 hover:border-navy-950/40"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
