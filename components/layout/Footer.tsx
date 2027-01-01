import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="container-jsi grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="inline-flex rounded-xl bg-white px-3 py-2">
            <Logo />
          </div>
          <p className="mt-5 max-w-xs text-[0.95rem] leading-7 text-white/72">
            Jeevan Surgical Instruments manufactures surgical instruments for
            professional buyers and international partners.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-bold tracking-[0.14em] text-ice uppercase">
            Quick Links
          </h2>
          <ul className="mt-5 space-y-3">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="footer-link">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold tracking-[0.14em] text-ice uppercase">
            Our Pages
          </h2>
          <ul className="mt-5 space-y-3">
            <li>
              <Link href="/about" className="footer-link">
                Company Overview
              </Link>
            </li>
            <li>
              <Link href="/products" className="footer-link">
                Product Range
              </Link>
            </li>
            <li>
              <Link href="/contact" className="footer-link">
                Product Enquiries
              </Link>
            </li>
            <li>
              <Link href="/contact" className="footer-link">
                Contact Details
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold tracking-[0.14em] text-ice uppercase">
            Contact
          </h2>
          <ul className="mt-5 space-y-3 text-white/78">
            <li>{site.contact.address}</li>
            <li>
              <a href={site.contact.emailHref} className="footer-link">
                {site.contact.email}
              </a>
            </li>
            <li>
              <a href={site.contact.phoneHref} className="footer-link">
                {site.contact.phone}
              </a>
            </li>
            <li>
              <a
                href={site.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-semibold text-[#7ee0b0] hover:text-white"
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp {site.whatsapp.display}
              </a>
            </li>
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            {site.social.map((item) => (
              <span
                key={item.label}
                className="chip"
                title={`${item.label} link to be updated`}
              >
                {item.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-jsi flex flex-col gap-2 py-5 text-sm text-white/55 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Jeevan Surgical Instruments. All Rights Reserved.</p>
          <p>Surgical Instruments Manufacturing</p>
        </div>
      </div>
    </footer>
  );
}
