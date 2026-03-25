import logoImg from "@/assets/safex-logo.jpg";

export function Logo({ className = "h-8" }: { className?: string }) {
  return <img src={logoImg} alt="SafeX" className={className} />;
}
