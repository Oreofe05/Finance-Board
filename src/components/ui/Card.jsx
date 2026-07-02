import { cn } from "../../utils/cn";

const Card = ({ children, className }) => {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl",
        "border border-white/[0.06]",
        "bg-[#17181D]",
        "shadow-[0_0_0_1px_rgba(255,255,255,0.02)]",
        "transition-all duration-300",
        "hover:border-white/10",
        "hover:-translate-y-1",
        "hover:shadow-2xl",
        className
      )}
    >
      {children}
    </div>
  );
};

export default Card;