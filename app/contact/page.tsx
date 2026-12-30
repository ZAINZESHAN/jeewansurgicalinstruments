import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHero } from "@/components/ui/PageHero";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Jeevan Surgical Instruments for company and product enquiries. Use the enquiry form or WhatsApp +92 306 6629656.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Start a professional conversation with JSI."
        description="Use the enquiry form for company or product questions, or message JSI on WhatsApp."
        image="/images/clinical.jpg"
        imageAlt="Surgical team working in an operating theatre"
      />

      <section className="section-pad bg-ice">
        <div className="container-jsi grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <aside>
            <p className="eyebrow">Contact Information</p>
            <h2 className="heading-lg mt-4 text-navy">
              Contact details
            </h2>
            <p className="mt-4 text-muted">
              Message JSI on WhatsApp for product and company enquiries. Official
              address, email and telephone details will appear here once they are
              confirmed.
            </p>

            <dl className="mt-8 space-y-5">
              {[
                ["Address", site.contact.address],
                ["Email", site.contact.email],
                ["Phone", site.contact.phone],
                ["Hours", site.contact.hours],
              ].map(([label, value]) => (
                <div key={label} className="border-b border-line pb-4">
                  <dt className="text-xs font-bold tracking-[0.16em] text-teal uppercase">
                    {label}
                  </dt>
                  <dd className="mt-1 text-navy">{value}</dd>
                </div>
              ))}
              <div className="border-b border-line pb-4">
                <dt className="text-xs font-bold tracking-[0.16em] text-teal uppercase">
                  WhatsApp
                </dt>
                <dd className="mt-1">
                  <a
                    href={site.whatsapp.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-navy transition-colors hover:text-teal"
                  >
                    {site.whatsapp.display}
                  </a>
                </dd>
              </div>
            </dl>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-line bg-ice px-4 py-4 transition-colors hover:border-teal">
                <p className="text-xs font-bold tracking-[0.14em] text-teal uppercase">
                  Email
                </p>
                <p className="mt-2 text-sm text-navy">Email address to be updated</p>
              </div>
              <a
                href={site.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-line bg-ice px-4 py-4 transition-colors hover:border-teal"
              >
                <p className="text-xs font-bold tracking-[0.14em] text-teal uppercase">
                  WhatsApp
                </p>
                <p className="mt-2 text-sm text-navy">{site.whatsapp.display}</p>
              </a>
            </div>

            <div className="mt-6">
              <ButtonLink href={site.whatsapp.href} variant="whatsapp">
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp {site.whatsapp.display}
              </ButtonLink>
            </div>
          </aside>

          <div className="rounded-[1.5rem] border border-line bg-white p-6 shadow-[0_18px_40px_-28px_rgba(22,52,92,0.35)] md:p-8">
            <p className="eyebrow">Enquiry Form</p>
            <h2 className="heading-lg mt-4 text-navy">Send an enquiry</h2>
            <p className="mt-3 mb-8 text-muted">
              Complete the form below. Required fields are validated before the
              enquiry can be submitted.
            </p>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
