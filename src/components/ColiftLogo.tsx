import Image from "next/image";

interface ColiftLogoProps {
  variant?: "dark" | "white";
  className?: string;
  priority?: boolean;
}

export function ColiftLogo({
  variant = "dark",
  className = "h-6 w-auto",
  priority = false,
}: ColiftLogoProps) {
  const src =
    variant === "white"
      ? "/brand/colift-wordmark-white.png"
      : "/brand/colift-wordmark-dark.png";

  return (
    <Image
      src={src}
      alt="Colift"
      width={331}
      height={101}
      priority={priority}
      className={`select-none object-contain ${className}`}
    />
  );
}
