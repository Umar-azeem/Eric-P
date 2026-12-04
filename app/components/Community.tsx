import { Handshake, BadgePercent, Zap, Infinity as InfinityIcon } from "lucide-react";
import BrandButton from "./shared/BrandButton";
import Reveal from "./shared/Reveal";
import SectionHeading from "./shared/SectionHeading";
import { site } from "@/app/data/site-config";

const promises = [
  { icon: BadgePercent, label: "Competitive rates" },
  { icon: Zap, label: "Fast & simple process" },
  { icon: InfinityIcon, label: "Application to closing & beyond" },
];

export default function Community() {
  return (
    <section className="bg-cream px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        <div className="text-center lg:text-left">
          <SectionHeading
            align="left"
            eyebrow="Why work with Eric"
            title="The Right Partner For One Of Life's Biggest Decisions."
          />

          <Reveal
            as="p"
            delay={150}
            className="mx-auto mt-6 mb-10 max-w-2xl text-[15px] leading-relaxed text-stone-600 lg:mx-0"
          >
            {site.about[0]}
          </Reveal>

          <ul className="mb-10 grid gap-3 sm:grid-cols-3">
            {promises.map(({ icon: Icon, label }, i) => (
              <Reveal as="li" key={label} delay={200 + i * 100}>
                <div className="group flex h-full items-center gap-3 rounded-xl border border-sand bg-white px-4 py-3 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/20 hover:shadow-md">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-mist text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-semibold text-brand-ink">{label}</span>
                </div>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={300} className="flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <BrandButton href="/contact-us" size="lg" arrow>
              Let&apos;s Talk
            </BrandButton>
            <BrandButton href="/about" variant="outline" size="lg">
              About Eric
            </BrandButton>
          </Reveal>
        </div>

        <Reveal direction="right" className="relative mx-auto w-full max-w-[540px] pb-14">
          <div className="absolute -right-4 -top-4 h-full w-full rounded-3xl bg-gradient-to-br from-brand to-brand-2" aria-hidden="true" />
          <div className="group relative overflow-hidden rounded-3xl shadow-2xl">
            <img
              src="/img/we.jpg"
              alt="A happy family relaxing at home"
              className="h-[300px] w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110 sm:h-[380px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand/50 via-transparent to-transparent" />
          </div>

          <div className="absolute bottom-0 left-1/2 flex w-[90%] -translate-x-1/2 items-center gap-4 rounded-2xl bg-white px-5 py-4 shadow-xl sm:w-[420px] sm:gap-6">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-brand-2 text-white">
              <Handshake className="h-6 w-6" />
            </span>
            <p className="font-display text-base italic leading-snug text-brand-ink sm:text-lg">
              Prefer to meet one on one?
              <br />
              <a
                href={site.phone.href}
                className="not-italic font-sans text-sm font-semibold text-brand-2 underline-offset-4 hover:underline"
              >
                Call {site.phone.display} to schedule
              </a>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
