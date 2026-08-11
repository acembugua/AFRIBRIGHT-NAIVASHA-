const VARIANTS = {
  primary:
    "bg-lime-500 text-ink hover:bg-lime-400 shadow-glow",
  ghost:
    "border border-white/25 text-mist hover:border-white/60 hover:bg-white/5",
  dark:
    "bg-navy-900 text-mist border border-white/10 hover:bg-navy-800",
};

export default function Button({
  as = "button",
  variant = "primary",
  className = "",
  children,
  ...props
}) {
  const Tag = as;
  return (
    <Tag
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-display text-sm font-semibold tracking-wide transition-all duration-300 active:scale-[0.97] ${VARIANTS[variant]} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
