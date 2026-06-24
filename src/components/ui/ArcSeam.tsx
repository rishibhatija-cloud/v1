/**
 * A full-bleed curved transition placed between two sections. The dome takes
 * the colour of the section *below* it and rises into the lighter section
 * above, crowned with a soft red glow line at the crest. This sculpted seam is
 * the signature device that breaks an otherwise flat, single-tone page.
 */
export function ArcSeam({
  color = "#f5f5f5",
  className = "",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={`relative -mb-px h-10 overflow-hidden sm:h-16 ${className}`}
    >
      {/* Wide ellipse: corners sit lower than the centre crest -> gentle dome */}
      <div
        className="absolute -left-[15%] top-0 h-[160px] w-[130%] rounded-[50%]"
        style={{ backgroundColor: color }}
      />
      {/* Glowing hairline along the crest */}
      <div className="arc-seam-glow absolute left-1/2 top-0 h-px w-1/2 -translate-x-1/2" />
    </div>
  );
}
