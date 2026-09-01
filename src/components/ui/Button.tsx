import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "outline" | "solid" | "ghost";
}

export default function Button({ variant = "outline", className = "", ...props }: ButtonProps) {
  const base =
    variant === "solid"
      ? "btn-pill-solid"
      : variant === "ghost"
      ? "inline-flex items-center gap-2 text-sm font-medium text-ink/70 hover:text-ink transition-colors"
      : "btn-pill";

  return <button className={`${base} ${className}`} {...props} />;
}
