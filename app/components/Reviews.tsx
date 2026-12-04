import { MessageSquareQuote, ExternalLink, PenLine } from "lucide-react";
import BrandButton from "./shared/BrandButton";
import Reveal from "./shared/Reveal";
import TextReveal from "./shared/TextReveal";
import { site } from "@/app/data/site-config";

/**
 * Client reviews page. Points to Eric's verified reviews on Zillow
 * rather than displaying testimonials on this site.
 */
export default function Reviews() {
  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-deep via-brand to-brand-2 px-4 pb-20 pt-32 text-center text-white sm:pt-40">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 top-0 h-96 w-96 animate-glow rounded-full bg-brand-2/70 blur-3xl" />
        <div className="relative mx-auto max-w-3xl">
          <div className="animate-hero-in mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-brand-blush">
            <MessageSquareQuote className="h-7 w-7" />
          </div>
          <TextReveal
            as="h1"
            immediate
            delay={120}
            text="Client Reviews"
            className="mb-4 font-display text-4xl font-bold sm:text-6xl"
          />
          <p className="animate-hero-in mx-auto max-w-xl text-lg text-white/80" style={{ animationDelay: "450ms" }}>
            Read what Eric&apos;s clients say about working with him, in their
            own words, on his verified Zillow lender profile.
          </p>
        </div>
      </section>

      <div className="mx-auto grid max-w-5xl gap-6 px-4 py-16 sm:px-6 md:grid-cols-2">
        <Reveal>
          <a
            href={site.social.zillow}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-full flex-col justify-between rounded-3xl bg-gradient-to-br from-brand to-brand-2 p-8 text-white shadow-xl shadow-brand/25 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl"
          >
            <ExternalLink className="h-8 w-8 text-brand-blush transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            <div className="mt-10">
              <h2 className="font-display text-2xl font-bold">Read Reviews on Zillow</h2>
              <p className="mt-2 text-white/75">Verified reviews from real clients.</p>
            </div>
          </a>
        </Reveal>
        <Reveal delay={120}>
          <div className="flex h-full flex-col justify-between rounded-3xl border border-sand bg-white p-8 shadow-lg">
            <PenLine className="h-8 w-8 text-brand" />
            <div className="mt-10">
              <h2 className="font-display text-2xl font-bold text-brand-ink">Worked With Eric?</h2>
              <p className="mt-2 text-stone-600">
                Your feedback helps other buyers find the right partner. Share
                your experience on Eric&apos;s Zillow profile.
              </p>
              <BrandButton href={site.social.zillow} variant="outline" arrow className="mt-6">
                Leave A Review
              </BrandButton>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
