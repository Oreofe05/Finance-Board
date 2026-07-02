import { cn } from "../../utils/cn";

const Badge = ({
  positive = true,
  children,
}) => {
  return (
    <span
      className={cn(
        "rounded-full",
        "px-3 py-1",
        "text-xs",
        "font-semibold",
        positive
          ? "bg-emerald-500/10 text-emerald-400"
          : "bg-rose-500/10 text-rose-400"
      )}
    >
      {children}
    </span>
  );
};

export default Badge;