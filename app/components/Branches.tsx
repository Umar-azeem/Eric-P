import { Building2, MapPin, Navigation, Phone, Mail } from "lucide-react";
import BrandButton from "./shared/BrandButton";
import Reveal from "./shared/Reveal";
import TextReveal from "./shared/TextReveal";
import { site } from "@/app/data/site-config";

/** Office location page for Eric's Philadelphia office. */
export default function Branches() {
  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-deep via-brand to-brand-2 px-4 pb-20 pt-32 text-center text-white sm:pt-40">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 top-0 h-96 w-96 animate-glow rounded-full bg-brand-2/70 blur-3xl" />
        <div className="relative mx-auto max-w-3xl">
          <p className="animate-hero-in mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm text-brand-blush">
            <Building2 className="h-4 w-4" /> Office Location
          </p>
          <TextReveal
            as="h1"
            immediate
            delay={120}
            text="Visit Eric In Philadelphia"
            className="mb-4 font-display text-4xl font-bold sm:text-6xl"
          />
          <p className="animate-hero-in text-lg text-white/80" style={{ animationDelay: "500ms" }}>
            {site.address.line1}, {site.address.line2}
          </p>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.4fr]">
        <Reveal direction="right">
          <div className="h-full rounded-3xl border border-sand bg-white p-8 shadow-[0_24px_60px_-35px_rgba(71,0,0,0.5)]">
            <h2 className="mb-6 font-display text-2xl font-bold text-brand-ink">Office Details</h2>
            <ul className="space-y-5 text-sm">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                <span className="font-medium text-brand-ink">
                  {site.address.line1}
                  <br />
                  {site.address.line2}
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                <span>
                  <a href={site.phone.href} className="font-medium text-brand-ink hover:text-brand">
                    {site.phone.display}
                  </a>
                  <span className="text-stone-400"> · Direct </span>
                  <a href={site.directPhone.href} className="font-medium text-brand-ink hover:text-brand">
                    {site.directPhone.display}
                  </a>
                </span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                <a href={site.email.href} className="break-all font-medium text-brand-ink hover:text-brand">
                  {site.email.display}
                </a>
              </li>
            </ul>
            <p className="mt-6 text-sm text-stone-500">
              Meetings are by appointment. Call ahead and Eric will set a time
              that works for you, in person or by phone.
            </p>
            <div className="mt-8 flex flex-col gap-3">
              <BrandButton href={site.address.mapsUrl} icon={<Navigation className="h-4 w-4" />}>
                Get Directions
              </BrandButton>
              <BrandButton href={site.phone.href} variant="outline" icon={<Phone className="h-4 w-4" />}>
                Schedule A Meeting
              </BrandButton>
            </div>
          </div>
        </Reveal>

        <Reveal direction="left" className="overflow-hidden rounded-3xl border border-sand shadow-lg">
          <iframe
            title={`Map of ${site.name}'s office`}
            src={site.address.embedUrl}
            className="h-[380px] w-full lg:h-full lg:min-h-[480px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Reveal>
      </div>
    </div>
  );
}
