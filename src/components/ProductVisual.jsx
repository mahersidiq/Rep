export default function ProductVisual({
  line = "Original",
  flavor = "Citrus",
  size = "medium",
  eager = false,
  className = "",
}) {
  return (
    <div
      className={`product-visual product-visual--${size} product-visual--${flavor.toLowerCase()} ${className}`}
    >
      <img
        alt={`REP ${line} ${flavor} performance pouch can with pouch`}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        src={`/images/${line.toLowerCase()}-${flavor.toLowerCase()}.webp`}
      />
    </div>
  );
}
