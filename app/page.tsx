import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EnquiryCta } from "@/components/ui/EnquiryCta";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  description:
    "Official website of Jeevan Surgical Instruments, a surgical instruments manufacturer serving professional buyers and international partners.",
};

const features = [
  {
    number: "01",
    title: "Precision in every detail",
    text: "Surgical instruments demand careful workmanship. JSI presents a manufacturing approach centred on accuracy, finish and consistency.",
  },
  {
    number: "02",
    title: "Quality-focused production",
    text: "Quality is treated as a daily responsibility, from material handling through to the finished instrument prepared for professional use.",
  },
  {
    number: "03",
    title: "Professional partnership",
    text: "The company is organised around clear communication with buyers, distributors and partners who need dependable manufacturing support.",
  },
  {
    number: "04",
    title: "Customer satisfaction",
    text: "Enquiries are handled with care so that product discussions, requirements and follow-up remain straightforward and professional.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative isolate min-h-[34rem] overflow-hidden bg-navy-deep lg:min-h-[40rem]">
        <Image
          src="/images/instruments-hero.jpg"
          alt="Stainless steel surgical instruments arranged on a clean surface"
          fill
          priority
          sizes="100vw"
          className="object-cover object-right"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,35,68,0.97)_0%,rgba(11,35,68,0.9)_28%,rgba(11,35,68,0.62)_52%,rgba(12,151,184,0.22)_72%,rgba(11,35,68,0.12)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,35,68,0.28)_0%,transparent_28%,transparent_72%,rgba(11,35,68,0.35)_100%)] lg:hidden" />
        <div className="container-jsi relative flex min-h-[34rem] items-center py-16 lg:min-h-[40rem] lg:py-20">
          <div className="max-w-xl">
            <p className="eyebrow text-ice">Jeevan Surgical Instruments</p>
            <h1 className="heading-xl mt-5 text-white">
              Surgical instruments manufactured with precision.
            </h1>
            <p className="lead mt-6 max-w-lg text-white/85">
              JSI is a surgical instruments manufacturer serving professional
              buyers who expect careful workmanship, consistent quality and a
              straightforward business relationship.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/about" variant="primary">
                About Us
              </ButtonLink>
              <ButtonLink href="/contact" variant="outline">
                Contact Us
              </ButtonLink>
              <ButtonLink href={site.whatsapp.href} variant="whatsapp">
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-jsi grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Company"
              title="A manufacturing partner for professional surgical instruments."
              description="Jeevan Surgical Instruments manufactures surgical instruments for clinical and commercial buyers who expect careful workmanship and a professional business relationship."
            />
            <p className="mt-5 text-muted">
              JSI welcomes enquiries from distributors, hospitals and commercial
              partners. Additional company information will be published here as
              it is confirmed.
            </p>
            <div className="mt-8">
              <ButtonLink href="/about" variant="outline-navy">
                Learn more about JSI
              </ButtonLink>
            </div>
          </div>
          <div className="media-frame min-h-[320px] md:min-h-[420px]">
            <Image
              src="/images/surgical-set.jpg"
              alt="Surgical scissors, forceps and related instruments on a sterile drape"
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
            eyebrow="Why Choose JSI"
            title="A clear standard for professional buyers."
            description="These principles describe how JSI approaches manufacturing, quality and professional customer relationships."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {features.map((feature) => (
              <article key={feature.number} className="card p-7 md:p-8">
                <p className="inline-flex h-9 min-w-9 items-center justify-center rounded-lg bg-ice px-2 text-sm font-bold tracking-[0.12em] text-teal">
                  {feature.number}
                </p>
                <h3 className="heading-md mt-4 text-navy">{feature.title}</h3>
                <p className="mt-3 text-muted">{feature.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative isolate min-h-[420px] overflow-hidden">
        <Image
          src="/images/manufacturing.jpg"
          alt="Precision machining of metal components"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,35,68,0.92)_0%,rgba(11,35,68,0.62)_55%,rgba(12,151,184,0.22)_100%)]" />
        <div className="container-jsi relative flex min-h-[420px] items-center py-16 md:py-20">
          <div className="max-w-xl">
            <p className="eyebrow text-ice">Manufacturing</p>
            <h2 className="heading-lg mt-4 text-white">
              Quality begins in the way an instrument is made.
            </h2>
            <p className="lead mt-5 text-white/85">
              Surgical instrument manufacturing depends on controlled processes,
              careful finishing and attention to the details that professionals
              notice in daily use. JSI presents this manufacturing identity with
              a focus on precision and consistency.
            </p>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-jsi grid items-center gap-12 lg:grid-cols-2">
          <div className="media-frame min-h-[360px]">
            <Image
              src="/images/precision-instrument.jpg"
              alt="Close view of a stainless steel surgical instrument"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionHeading
              eyebrow="Precision and Quality"
              title="A commitment that belongs in every instrument."
              description="JSI’s work is guided by precision, quality and customer satisfaction. These values shape how the company presents itself to surgeons, hospitals, distributors and export partners."
            />
            <ul className="mt-8 space-y-4">
              {[
                "Precision as a manufacturing discipline, not a slogan.",
                "Quality considered throughout production and presentation.",
                "Customer satisfaction supported by clear, professional communication.",
              ].map((item) => (
                <li key={item} className="flex gap-3 text-muted">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-teal" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <EnquiryCta />
    </>
  );
}
