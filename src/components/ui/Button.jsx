import { cn } from "../../utils/cn";

const Button = ({
  children,
  className,
  variant = "primary",
  ...props
}) => {
  const variants = {
    primary:
      "bg-emerald-500 text-black hover:bg-emerald-400",

    secondary:
      "bg-zinc-800 hover:bg-zinc-700 text-white",

    ghost:
      "hover:bg-white/5 text-zinc-300",
  };

  return (
    <button
      className={cn(
        "rounded-xl px-5 py-2.5",
        "font-medium",
        "transition-all",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;