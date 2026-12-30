import type { Metadata } from "next";
import Image from "next/image";
import { EnquiryCta } from "@/components/ui/EnquiryCta";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Jeevan Surgical Instruments, a surgical instruments manufacturer focused on precision, quality and customer satisfaction.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="A surgical instruments manufacturer with a professional outlook."
        description="Jeevan Surgical Instruments serves buyers, distributors and partners who want a clear view of the company and its manufacturing identity."
        image="/images/clinical.jpg"
        imageAlt="Surgical team working in an operating theatre"
      />

      <section className="section-pad">
        <div className="container-jsi grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Company Introduction"
              title="Jeevan Surgical Instruments"
              description="JSI manufactures surgical instruments for professional use. The company serves audiences who value careful workmanship, consistent presentation and a serious approach to quality."
            />
            <p className="mt-5 text-muted">
              JSI is committed to precision, quality and customer satisfaction.
              Confirmed history, certifications and operational figures will be
              added to this page when they are available.
            </p>
          </div>
          <div className="media-frame min-h-[340px] md:min-h-[430px]">
            <Image
              src="/images/surgical-set.jpg"
              alt="Surgical instruments prepared on a sterile surface"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="section-pad bg-ice">
        <div className="container-jsi grid gap-6 md:grid-cols-2">
          <article className="card p-8 md:p-10">
            <p className="eyebrow">Vision</p>
            <h2 className="heading-md mt-4 text-navy">
              To be a trusted name in surgical instrument manufacturing.
            </h2>
            <p className="mt-4 text-muted">
              JSI aims to be recognised by professional buyers for precision,
              quality and a dependable business relationship.
            </p>
          </article>
          <article className="card p-8 md:p-10">
            <p className="eyebrow">Mission</p>
            <h2 className="heading-md mt-4 text-navy">
              To manufacture with care and serve customers professionally.
            </h2>
            <p className="mt-4 text-muted">
              The company’s mission is to produce surgical instruments with a
              consistent focus on precision, quality and customer satisfaction.
            </p>
          </article>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-jsi">
          <SectionHeading
            eyebrow="Our Commitment"
            title="Precision, quality and customer satisfaction."
            description="These three commitments guide how JSI presents its work and how it intends to support professional customers."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                title: "Precision",
                text: "Surgical instruments must be made with care. JSI treats precision as a core manufacturing value.",
              },
              {
                title: "Quality",
                text: "Quality is approached as a continuous responsibility across production, finishing and presentation.",
              },
              {
                title: "Customer satisfaction",
                text: "Professional buyers deserve clear communication, careful handling of enquiries and respectful follow-up.",
              },
            ].map((item) => (
              <article key={item.title} className="card p-7">
                <h3 className="heading-md text-navy">{item.title}</h3>
                <p className="mt-3 text-muted">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-navy-deep text-white">
        <div className="container-jsi grid items-center gap-12 lg:grid-cols-2">
          <div className="media-frame media-frame-dark min-h-[320px] md:min-h-[420px]">
            <Image
              src="/images/machining.jpg"
              alt="Close view of precision metal machining"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="eyebrow text-ice">Manufacturing</p>
            <h2 className="heading-lg mt-4 text-white">
              Manufacturing centred on making instruments well.
            </h2>
            <p className="lead mt-5 text-white/85">
              JSI is a manufacturing company. The work of producing surgical
              instruments requires discipline, controlled processes and attention
              to finish. Specific facility details, equipment lists and production
              figures will be published when they are confirmed.
            </p>
          </div>
        </div>
      </section>

      <EnquiryCta
        title="Speak with JSI about your requirements"
        description="If you are evaluating a manufacturing partner for surgical instruments, send an enquiry and the team will respond with the information currently available."
      />
    </>
  );
}
