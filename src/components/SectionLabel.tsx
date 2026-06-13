import { cn } from "@/lib/utils";

interface SectionLabelProps {
  label: string;
  className?: string;
}

export default function SectionLabel({ label, className }: SectionLabelProps) {
  return (
    <span
      className={cn(
        "font-mono text-xs tracking-ultra-wide uppercase text-muted",
        className
      )}
    >
      {label}
    </span>
  );
}
