import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EnquiryCta } from "@/components/ui/EnquiryCta";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore the surgical instruments business of Jeevan Surgical Instruments. The product catalogue is coming soon. Contact JSI for product enquiries.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Surgical instruments for professional use."
        description="JSI manufactures surgical instruments for buyers who need a professional manufacturing partner. The formal product catalogue is being prepared."
        image="/images/instruments-hero.jpg"
        imageAlt="Collection of stainless steel surgical instruments"
      />

      <section className="section-pad">
        <div className="container-jsi grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Our Business"
              title="A product range built around surgical instruments."
              description="Jeevan Surgical Instruments is engaged in the manufacture of surgical instruments. Product names, specifications and catalogue files will be published only after they are finalised."
            />
            <p className="mt-5 text-muted">
              International buyers and distributors are welcome to send a product
              enquiry. The team can discuss requirements and share confirmed
              information as it becomes available.
            </p>
          </div>
          <div className="media-frame min-h-[360px] md:min-h-[480px]">
            <Image
              src="/images/surgical-set.jpg"
              alt="Surgical scissors and forceps arranged for professional use"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="section-pad bg-ice">
        <div className="container-jsi">
          <SectionHeading
            eyebrow="Range and Capabilities"
            title="A focused range for professional surgical use."
            description="Until the catalogue is complete, this page describes the company’s product focus in general terms. Confirmed instrument listings will be published here later."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                image: "/images/precision-instrument.jpg",
                alt: "Stainless steel surgical instrument on a dark surface",
                title: "Surgical instruments",
                text: "The company’s product focus is surgical instruments intended for professional clinical environments.",
              },
              {
                image: "/images/precision-machining.jpg",
                alt: "Precision machining of a metal component",
                title: "Manufacturing capability",
                text: "Instrument production depends on controlled making, finishing and presentation. Confirmed process details will be added later.",
              },
              {
                image: "/images/theatre.jpg",
                alt: "Surgical team using instruments in theatre",
                title: "Professional buyers",
                text: "The range is being prepared for hospitals, distributors, exporters and other professional customers.",
              },
            ].map((item) => (
              <article key={item.title} className="card overflow-hidden">
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="heading-md text-navy">{item.title}</h3>
                  <p className="mt-3 text-muted">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-jsi">
          <div className="rounded-[1.5rem] border border-line bg-ice px-6 py-14 text-center shadow-[0_18px_40px_-28px_rgba(22,52,92,0.3)] md:px-16">
            <p className="eyebrow justify-center">Catalogue</p>
            <h2 className="heading-lg mt-4 text-navy">
              Product Catalogue Coming Soon
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted">
              The official JSI product catalogue is not yet published. Product
              listings, specifications and downloadable files will appear here
              once they are confirmed.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <ButtonLink href="/contact" variant="primary">
                Contact Us for Product Enquiries
              </ButtonLink>
              <ButtonLink href={site.whatsapp.href} variant="whatsapp">
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp Enquiry
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <EnquiryCta
        title="Send a product enquiry"
        description="Tell us what you are looking for. JSI will respond with the product information currently available."
      />
    </>
  );
}
