import { ButtonLink } from "@/components/ui/ButtonLink";

export default function NotFound() {
  return (
    <section className="container-jsi section-pad text-center">
      <p className="eyebrow justify-center">404</p>
      <h1 className="heading-lg mt-4 text-navy">Page not found</h1>
      <p className="mx-auto mt-4 max-w-lg text-muted">
        The page you requested is not available. Return to the homepage or contact
        JSI with your enquiry.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <ButtonLink href="/" variant="primary">
          Home
        </ButtonLink>
        <ButtonLink href="/contact" variant="outline-navy">
          Contact Us
        </ButtonLink>
      </div>
    </section>
  );
}
