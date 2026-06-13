import { cn } from "@/lib/utils";

interface BentoCardProps {
  children: React.ReactNode;
  className?: string;
  span?: string;
  style?: React.CSSProperties;
}

export default function BentoCard({
  children,
  className,
  span,
  style,
}: BentoCardProps) {
  return (
    <div
      className={cn(
        "bg-bg-surface border border-border-hairline rounded-lg overflow-hidden",
        span,
        className
      )}
      style={style}
    >
      {children}
    </div>
  );
}
