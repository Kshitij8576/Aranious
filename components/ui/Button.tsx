import { cn } from "@/lib/utils";

interface Props {
  children: React.ReactNode;
  className?: string;
}

export default function Button({
  children,
  className,
}: Props) {
  return (
    <button
      className={cn(
        "px-6 py-3 rounded-xl font-medium transition-all",
        "bg-gradient-to-r from-cyan-400 to-blue-500",
        "hover:scale-105",
        className
      )}
    >
      {children}
    </button>
  );
}