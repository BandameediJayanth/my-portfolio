type PixelInkTransitionProps = {
  direction: "to-light" | "to-dark";
};

const topRowPattern = [1, 0, 1, 1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 1, 1, 0];
const bottomRowPattern = [0, 1, 0, 1, 1, 0, 1, 1, 0, 0, 1, 0, 1, 0, 1, 1];

export function PixelInkTransition({ direction }: PixelInkTransitionProps) {
  const isToLight = direction === "to-light";
  const topColor = isToLight ? "bg-[#09090b]" : "bg-[#f8f9fa]";
  const bottomColor = isToLight ? "bg-[#f8f9fa]" : "bg-[#070709]";

  return (
    <div
      aria-hidden="true"
      className="relative z-10 -my-px w-full overflow-hidden select-none"
    >
      <div className={`grid grid-cols-8 sm:grid-cols-16 ${bottomColor}`}>
        {topRowPattern.map((filled, index) => (
          <span
            key={`top-${index}`}
            className={`h-3 sm:h-4 ${
              filled === 1 ? topColor : "bg-transparent"
            }`}
          />
        ))}
      </div>
      <div className={`grid grid-cols-8 sm:grid-cols-16 ${topColor}`}>
        {bottomRowPattern.map((filled, index) => (
          <span
            key={`bot-${index}`}
            className={`h-3 sm:h-4 ${
              filled === 1 ? bottomColor : "bg-transparent"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
