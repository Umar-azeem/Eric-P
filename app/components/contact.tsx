"use client";

import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Lock,
  CheckCircle2,
  Smartphone,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import BrandButton from "./shared/BrandButton";
import Disclaimer from "./shared/Disclaimer";
import Reveal from "./shared/Reveal";
import SocialLinks from "./shared/SocialLinks";
import TextReveal from "./shared/TextReveal";
import { site } from "@/app/data/site-config";

const states = [
  ["AL", "Alabama"], ["AK", "Alaska"], ["AZ", "Arizona"], ["AR", "Arkansas"],
  ["CA", "California"], ["CO", "Colorado"], ["CT", "Connecticut"], ["DE", "Delaware"],
  ["DC", "District of Columbia"], ["FL", "Florida"], ["GA", "Georgia"], ["HI", "Hawaii"],
  ["ID", "Idaho"], ["IL", "Illinois"], ["IN", "Indiana"], ["IA", "Iowa"],
  ["KS", "Kansas"], ["KY", "Kentucky"], ["LA", "Louisiana"], ["ME", "Maine"],
  ["MD", "Maryland"], ["MA", "Massachusetts"], ["MI", "Michigan"], ["MN", "Minnesota"],
  ["MS", "Mississippi"], ["MO", "Missouri"], ["MT", "Montana"], ["NE", "Nebraska"],
  ["NV", "Nevada"], ["NH", "New Hampshire"], ["NJ", "New Jersey"], ["NM", "New Mexico"],
  ["NY", "New York"], ["NC", "North Carolina"], ["ND", "North Dakota"], ["OH", "Ohio"],
  ["OK", "Oklahoma"], ["OR", "Oregon"], ["PA", "Pennsylvania"], ["RI", "Rhode Island"],
  ["SC", "South Carolina"], ["SD", "South Dakota"], ["TN", "Tennessee"], ["TX", "Texas"],
  ["UT", "Utah"], ["VT", "Vermont"], ["VA", "Virginia"], ["WA", "Washington"],
  ["WV", "West Virginia"], ["WI", "Wisconsin"], ["WY", "Wyoming"],
] as const;

const goals = [
  "Home Purchase",
  "First-Time Home Purchase",
  "VA Home Loan",
  "Divorce Mortgage Solution (buyout or new purchase)",
  "Refinance for Lower Payment",
  "Refinance for Cash Out",
  "Home Equity Line of Credit (HELOC)",
  "Investment Property (Purchase or Refinance)",
  "General Mortgage Questions",
];

const inputClass =
  "w-full rounded-xl border border-input bg-cream/60 px-4 py-3 text-brand-ink placeholder:text-stone-400 transition-all duration-300 focus:border-brand focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand/10";

const contactMethods = [
  {
    icon: Phone,
    label: "Phone",
    value: site.phone.display,
    href: site.phone.href,
    note: "Call or text to start a conversation",
  },
  {
    icon: Smartphone,
    label: "Direct Line",
    value: site.directPhone.display,
    href: site.directPhone.href,
    note: "Reach Eric directly",
  },
  {
    icon: Mail,
    label: "Email",
    value: site.email.display,
    href: site.email.href,
    note: "Best for detailed questions and documents",
  },
];

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const firstName = formData.get("firstName") as string;
    const lastName = formData.get("lastName") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    const state = formData.get("state") as string;
    const primaryGoal = formData.get("primaryGoal") as string;
    const message = formData.get("message") as string;

    const emailSubject = encodeURIComponent(
      `Mortgage Inquiry from ${firstName} ${lastName}`,
    );
    const emailBody = encodeURIComponent(
      `Name: ${firstName} ${lastName}
Email: ${email}
Phone: ${phone}
State: ${state}
Primary Goal: ${primaryGoal}

Message:
${message || "No additional message provided."}

---
This inquiry was sent from the ${site.name} website.`,
    );

    window.location.href = `${site.email.href}?subject=${emailSubject}&body=${emailBody}`;

    setIsSubmitting(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex min-h-screen items-center justify-center rounded-3xl bg-gradient-to-br from-brand-deep via-brand to-brand-2 px-4 pt-24">
        <div className="animate-hero-in mx-auto max-w-2xl rounded-3xl bg-white p-10 text-center shadow-2xl">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-brand-mist">
            <CheckCircle2 className="h-8 w-8 text-brand" />
          </div>
          <h3 className="mb-2 font-display text-3xl font-bold text-brand-ink">
            Message Ready!
          </h3>
          <p className="mb-2 text-stone-600">
            Your email app has been opened with your message pre-filled. Just
            press send.
          </p>
          <p className="mb-8 text-sm text-stone-500">
            If it didn&apos;t open, email Eric directly at{" "}
            <a href={site.email.href} className="font-medium text-brand underline">
              {site.email.display}
            </a>{" "}
            or call{" "}
            <a href={site.phone.href} className="font-medium text-brand underline">
              {site.phone.display}
            </a>
            .
          </p>
          <Button
            onClick={() => setSubmitted(false)}
            className="rounded-xl bg-brand px-6 py-5 text-white hover:bg-brand-2"
          >
            Send Another Message
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen text-brand-ink">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-deep via-brand to-brand-2 text-center text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20 mix-blend-luminosity"
          style={{ backgroundImage: 'url("/img/h2.jpg")' }}
          aria-hidden="true"
        />
        <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-10 h-80 w-80 animate-float-slow rounded-full bg-brand-accent/40 blur-3xl" />
        <div className="relative z-10 mx-auto max-w-4xl px-5 pb-20 pt-32 sm:pt-40">
          <p className="animate-hero-in mb-4 text-xs font-bold uppercase tracking-[0.3em] text-brand-blush sm:text-sm">
            {site.title} · NMLS #{site.nmls}
          </p>
          <TextReveal
            as="h1"
            immediate
            delay={150}
            text={`Contact ${site.name}`}
            className="mb-6 font-display text-4xl font-bold tracking-tight sm:text-6xl"
          />
          <p
            className="animate-hero-in mx-auto max-w-2xl text-lg font-light text-white/80 sm:text-xl"
            style={{ animationDelay: "600ms" }}
          >
            Ready for a clear, straightforward mortgage plan? Let&apos;s connect.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-10 lg:col-span-5">
            <Reveal>
              <h2 className="mb-4 font-display text-3xl font-bold">A Direct Line to Expert Advice</h2>
              <p className="text-[15px] leading-relaxed text-stone-600">
                You&apos;re not just filling out a form. You&apos;re starting a
                conversation with a loan originator who will guide you through
                one of life&apos;s biggest purchase decisions.
              </p>
            </Reveal>

            <Reveal delay={100} className="space-y-4">
              {[
                {
                  title: "Fast, Personalized Response",
                  text: "Answers tailored to your situation, not a generic template email.",
                },
                {
                  title: "No Obligation, No Pressure",
                  text: "This is about discovery and planning. I'm here to provide clarity, not a sales pitch.",
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-brand" />
                  <div>
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="mt-1 text-sm text-stone-600">{item.text}</p>
                  </div>
                </div>
              ))}
            </Reveal>

            <div className="space-y-4 border-t border-sand pt-8">
              <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-stone-500">
                Other Ways to Connect
              </h3>
              {contactMethods.map(({ icon: Icon, label, value, href, note }, i) => (
                <Reveal key={label} delay={i * 90}>
                  <a
                    href={href}
                    className="group flex items-start gap-4 rounded-2xl border border-transparent p-3 transition-all duration-300 hover:border-sand hover:bg-white hover:shadow-md"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-mist text-brand transition-all duration-300 group-hover:-rotate-6 group-hover:bg-brand group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-[11px] uppercase tracking-wider text-stone-400">{label}</span>
                      <span className="block break-all text-lg font-bold leading-tight transition-colors group-hover:text-brand">
                        {value}
                      </span>
                      <span className="mt-1 block text-xs text-stone-500">{note}</span>
                    </span>
                  </a>
                </Reveal>
              ))}
              <Reveal delay={300}>
                <a
                  href={site.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 rounded-2xl border border-transparent p-3 transition-all duration-300 hover:border-sand hover:bg-white hover:shadow-md"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-mist text-brand transition-all duration-300 group-hover:-rotate-6 group-hover:bg-brand group-hover:text-white">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-[11px] uppercase tracking-wider text-stone-400">Office</span>
                    <span className="block font-bold leading-snug transition-colors group-hover:text-brand">
                      {site.address.line1}
                      <br />
                      {site.address.line2}
                    </span>
                    <span className="mt-1 block text-xs text-stone-500">Get directions</span>
                  </span>
                </a>
              </Reveal>
            </div>

            <div className="border-t border-sand pt-8">
              <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-stone-500">
                Follow &amp; Connect
              </h3>
              <SocialLinks tone="dark" />
            </div>
          </div>

          <Reveal direction="left" className="lg:col-span-7">
            <div className="rounded-3xl border border-sand bg-white p-6 shadow-[0_30px_70px_-35px_rgba(71,0,0,0.45)] sm:p-10">
              <h3 className="mb-2 font-display text-3xl font-bold">Send a Message</h3>
              <p className="mb-6 text-sm text-stone-500">
                Share a few details and Eric will follow up personally.
              </p>

              <div className="mb-8 flex flex-wrap gap-3">
                <a
                  href={site.email.href}
                  className="flex items-center gap-2 rounded-full bg-brand-mist px-3 py-1.5 text-xs font-medium text-brand transition-colors hover:bg-brand hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5" />
                  {site.email.display}
                </a>
                <a
                  href={site.directPhone.href}
                  className="flex items-center gap-2 rounded-full bg-brand-mist px-3 py-1.5 text-xs font-medium text-brand transition-colors hover:bg-brand hover:text-white"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {site.directPhone.display}
                </a>
              </div>

              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <label htmlFor="firstName" className="mb-2 block text-sm font-semibold">
                      First Name *
                    </label>
                    <input id="firstName" name="firstName" type="text" required autoComplete="given-name" className={inputClass} placeholder="John" />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="mb-2 block text-sm font-semibold">
                      Last Name *
                    </label>
                    <input id="lastName" name="lastName" type="text" required autoComplete="family-name" className={inputClass} placeholder="Doe" />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <label htmlFor="email" className="mb-2 block text-sm font-semibold">
                      Email Address *
                    </label>
                    <input id="email" name="email" type="email" required autoComplete="email" className={inputClass} placeholder="john@example.com" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-2 block text-sm font-semibold">
                      Phone Number *
                    </label>
                    <input id="phone" name="phone" type="tel" required autoComplete="tel" className={inputClass} placeholder="(555) 123-4567" />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <label htmlFor="state" className="mb-2 block text-sm font-semibold">
                      State *
                    </label>
                    <select id="state" name="state" required defaultValue="" className={inputClass}>
                      <option value="" disabled>
                        Select a state...
                      </option>
                      {states.map(([code, name]) => (
                        <option key={code} value={code}>
                          {name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="primaryGoal" className="mb-2 block text-sm font-semibold">
                      Primary Goal *
                    </label>
                    <select id="primaryGoal" name="primaryGoal" required defaultValue="" className={inputClass}>
                      <option value="" disabled>
                        Select a goal...
                      </option>
                      {goals.map((goal) => (
                        <option key={goal} value={goal}>
                          {goal}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-semibold">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    className={`${inputClass} resize-none`}
                    placeholder="Tell me about your mortgage needs..."
                  ></textarea>
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="group w-full rounded-xl bg-gradient-to-r from-brand via-brand-2 to-brand-accent bg-[length:200%_100%] bg-left py-6 text-base font-semibold text-white shadow-lg shadow-brand/25 transition-all duration-500 hover:-translate-y-0.5 hover:bg-right hover:shadow-xl disabled:opacity-70"
                >
                  {isSubmitting ? "Opening Email..." : "Send Message"}
                  <Send className="ml-1 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                </Button>

                <div className="flex items-center justify-center gap-2 text-xs text-stone-400">
                  <Lock className="h-3.5 w-3.5" />
                  <span>Your email app will open with your message pre-filled</span>
                </div>
              </form>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-16 overflow-hidden rounded-3xl border border-sand shadow-lg">
          <iframe
            title={`Map of ${site.name}'s office`}
            src={site.address.embedUrl}
            className="h-[320px] w-full grayscale-[30%] sm:h-[400px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Reveal>

        <div className="mt-16 rounded-3xl bg-cream p-6 sm:p-8">
          <Disclaimer tone="light" />
          <div className="mt-6 flex justify-center sm:justify-start">
            <BrandButton href={site.nmlsVerifyUrl} variant="ghost" arrow size="md">
              NMLS Consumer Access
            </BrandButton>
          </div>
        </div>
      </div>
    </div>
  );
}
