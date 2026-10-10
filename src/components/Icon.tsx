import * as icons from "lucide-react";
import type { LucideProps } from "lucide-react";

type IconName = keyof typeof icons;

export default function Icon({
  name,
  className,
  strokeWidth,
}: {
  name: string;
  className?: string;
  strokeWidth?: number;
}) {
  const Cmp = icons[name as IconName] as React.ComponentType<LucideProps> | undefined;
  if (!Cmp) return null;
  return <Cmp className={className} strokeWidth={strokeWidth} />;
}
