import { forwardRef } from "react";
import logoImg from "@/assets/safex-logo.jpg";

export const Logo = forwardRef<HTMLImageElement, { className?: string }>(
  ({ className = "h-8" }, ref) => {
    return <img ref={ref} src={logoImg} alt="SafeX" className={className} />;
  }
);
Logo.displayName = "Logo";
