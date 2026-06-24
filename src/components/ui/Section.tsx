import { type ReactNode } from "react";

const widthMap = {
  narrow: "max-w-4xl",
  default: "max-w-6xl",
  wide: "max-w-7xl",
  full: "max-w-[1400px]",
} as const;

export function Section({
  id,
  children,
  className = "",
  width = "wide",
  bleed = false,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  width?: keyof typeof widthMap;
  bleed?: boolean;
}) {
  return (
    <section
      id={id}
      className={`relative px-4 sm:px-6 lg:px-10 ${bleed ? "" : "py-20 md:py-28"} ${className}`}
    >
      <div className={`mx-auto ${widthMap[width]}`}>{children}</div>
    </section>
  );
}
