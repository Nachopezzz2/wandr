import { forwardRef } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant = "primary", size = "md", children, ...props }, ref) => {
  const base = "inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 rounded-[6px] whitespace-nowrap select-none focus-visible:outline-none";
  const sizes = { sm: "h-9 px-4 text-[13px]", md: "h-11 px-6 text-[14px]", lg: "h-[52px] px-8 text-[15px]" };
  const variants = {
    primary: "bg-[#C4975A] text-[#080808] hover:bg-[#7A5C35]",
    secondary: "border border-[#C4975A] text-[#C4975A] bg-transparent hover:bg-[#C4975A15]",
    ghost: "text-[#8A8480] hover:text-[#C4975A] bg-transparent",
  };
  return <button ref={ref} className={cn(base, sizes[size], variants[variant], className)} style={{ fontFamily: "Inter, sans-serif" }} {...props}>{children}</button>;
});
Button.displayName = "Button";
