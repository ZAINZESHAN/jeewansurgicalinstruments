import Link from "next/link";
import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "navy" | "outline" | "outline-navy" | "whatsapp";
  className?: string;
};

const variants = {
  primary: "btn btn-primary",
  navy: "btn btn-navy",
  outline: "btn btn-outline",
  "outline-navy": "btn btn-outline-navy",
  whatsapp: "btn btn-whatsapp",
};

function isExternal(href: string) {
  return href.startsWith("http://") || href.startsWith("https://");
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonLinkProps) {
  const classes = `${variants[variant]} ${className}`.trim();

  if (isExternal(href)) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
