import Image from "next/image";

interface LogoProps {
  className?: string;
  width?: number;
  iconOnly?: boolean;
  priority?: boolean;
}

/** The approved BitCorp gold-and-white artwork, used on dark backgrounds. */
export function Logo({
  className = "",
  width = 160,
  iconOnly = false,
  priority = false,
}: LogoProps) {
  const height = Math.round(width * (iconOnly ? 368 / 544 : 634 / 1048));
  return (
    <Image
      src={iconOnly ? "/images/bitcorp-gold-mark.webp" : "/images/bitcorp-gold-logo.webp"}
      alt={iconOnly ? "BitCorp emblem" : "BitCorp, Inc. — Business Accelerator"}
      width={width}
      height={height}
      className={className}
      priority={priority}
    />
  );
}
