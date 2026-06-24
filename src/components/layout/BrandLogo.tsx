const LOGO_SRC = "/Newsreach-Large.png";
const LOGO_WIDTH = 184;
const LOGO_HEIGHT = 72;

export function BrandLogo({
  priority = false,
  size = "md",
}: {
  priority?: boolean;
  size?: "sm" | "md" | "lg";
}) {
  const heightClass =
    size === "sm" ? "h-8 max-h-8" : size === "lg" ? "h-10 max-h-11 sm:h-11" : "h-9 max-h-9";

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={LOGO_SRC}
      alt="NewsReach"
      width={LOGO_WIDTH}
      height={LOGO_HEIGHT}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={`block w-auto object-contain ${heightClass}`}
    />
  );
}
