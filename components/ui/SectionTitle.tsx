import type { ReactNode } from "react";

export default function SectionTitle({
  eyebrow,
  title,
  description,
  light = false,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  light?: boolean;
  align?: "center" | "left";
}) {
  return (
    <div className={`mb-10 md:mb-14 ${align === "left" ? "text-left" : "text-center"}`}>
      {eyebrow && (
        <p className={`text-xs font-bold tracking-[0.25em] uppercase mb-3 ${light ? "text-white/70" : "text-blue"}`}>
          {eyebrow}
        </p>
      )}
      <h2 className={`text-2xl md:text-[40px] font-bold mb-3 ${light ? "text-white" : "text-navy"}`}>{title}</h2>
      {description && (
        <p className={`text-lg md:text-xl ${light ? "text-white/70" : "text-muted"}`}>{description}</p>
      )}
    </div>
  );
}
