import Image from "next/image";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
}: PageHeroProps) {
  return (
    <section className="relative isolate min-h-[420px] overflow-hidden bg-navy-deep md:min-h-[500px]">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,35,68,0.92)_0%,rgba(11,35,68,0.72)_42%,rgba(12,151,184,0.22)_70%,rgba(11,35,68,0.18)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,35,68,0.2)_0%,transparent_35%,rgba(11,35,68,0.28)_100%)]" />
      <div className="container-jsi relative flex min-h-[420px] items-end py-16 md:min-h-[500px] md:py-20">
        <div className="max-w-2xl">
          <p className="eyebrow text-ice">{eyebrow}</p>
          <h1 className="heading-xl mt-4 text-white">{title}</h1>
          <p className="lead mt-5 max-w-xl text-white/85">{description}</p>
        </div>
      </div>
    </section>
  );
}
