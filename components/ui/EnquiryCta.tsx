import { ButtonLink } from "@/components/ui/ButtonLink";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { site } from "@/lib/site";

type EnquiryCtaProps = {
  title?: string;
  description?: string;
};

export function EnquiryCta({
  title = "Discuss your surgical instrument requirements",
  description = "Share your enquiry with JSI. Our team will respond with the information currently available and guide the next step.",
}: EnquiryCtaProps) {
  return (
    <section className="bg-ice">
      <div className="container-jsi py-16 md:py-20">
        <div className="rounded-[1.5rem] border border-line bg-white px-6 py-12 shadow-[0_18px_40px_-28px_rgba(22,52,92,0.35)] md:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow justify-center">Enquiries</p>
            <h2 className="heading-lg mt-4 text-navy">{title}</h2>
            <p className="lead mt-4 text-muted">{description}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <ButtonLink href={site.whatsapp.href} variant="whatsapp">
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp
              </ButtonLink>
              <ButtonLink href="/contact" variant="primary">
                Contact Us
              </ButtonLink>
              <ButtonLink href="/about" variant="outline-navy">
                About Us
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
