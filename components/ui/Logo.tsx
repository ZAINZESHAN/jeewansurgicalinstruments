import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  className?: string;
  priority?: boolean;
};

export function Logo({ className = "", priority = false }: LogoProps) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center ${className}`}
      aria-label="Jeevan Surgical Instruments home"
    >
      <Image
        src="/logo.png"
        alt="Jeevan Surgical Instruments"
        width={565}
        height={377}
        priority={priority}
        className="h-11 w-auto md:h-12"
      />
    </Link>
  );
}
