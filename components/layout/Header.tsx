"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { site } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-white/95 backdrop-blur-md transition-shadow duration-200 ${
        scrolled ? "border-line shadow-[0_10px_30px_rgba(22,52,92,0.08)]" : "border-line/80 shadow-sm shadow-navy/5"
      }`}
    >
      <div className="container-jsi flex h-16 items-center justify-between gap-4 md:h-[4.5rem] md:gap-6">
        <Logo priority />

        <nav className="ml-auto hidden items-center gap-7 lg:flex" aria-label="Primary">
          {site.nav.map((item) => {
            const active = pathname === item.href;
            const isContact = item.href === "/contact";

            if (isContact) {
              return (
                <div key={item.href} className="flex items-center gap-2.5">
                  <a
                    href={site.whatsapp.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="whatsapp-icon-btn"
                    aria-label={`WhatsApp ${site.whatsapp.display}`}
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                  </a>
                  <Link href={item.href} className="btn btn-primary min-h-10 px-5">
                    {item.label}
                  </Link>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link ${active ? "is-active" : ""}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:hidden">
          <a
            href={site.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-icon-btn"
            aria-label={`WhatsApp ${site.whatsapp.display}`}
          >
            <WhatsAppIcon className="h-5 w-5" />
          </a>
          <button
            type="button"
            className="icon-btn"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 h-[1.5px] w-full bg-navy transition ${
                  open ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute top-1.5 left-0 h-[1.5px] w-full bg-navy transition ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 h-[1.5px] w-full bg-navy transition ${
                  open ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-menu" className="border-t border-line bg-white lg:hidden">
          <nav className="container-jsi flex flex-col py-4" aria-label="Mobile">
            {site.nav.map((item) => {
              const active = pathname === item.href;
              const isContact = item.href === "/contact";

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={
                    isContact
                      ? "btn btn-primary mt-3"
                      : `border-b border-line py-3.5 text-[1rem] font-bold transition-colors hover:border-teal hover:text-teal ${
                          active ? "text-teal" : "text-navy"
                        }`
                  }
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={site.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp mt-3"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp {site.whatsapp.display}
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
