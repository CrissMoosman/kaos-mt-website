import Image from "next/image";
import OfferButton from "@/components/offers/OfferButton";
import { weeklyClasses, type Offer } from "@/data/offers";

const display = { fontFamily: "var(--font-display)" };
const h2 = "text-4xl md:text-5xl text-white uppercase leading-tight";

export default function OfferPage({ offer }: { offer: Offer }) {
  const cta = { name: offer.name, price: offer.price, signupUrl: offer.signupUrl };

  return (
    <main className="bg-neutral-950">
      {/* Hero */}
      <section className="relative overflow-hidden min-h-svh md:min-h-0">
        <Image
          src={offer.heroImage}
          alt={offer.heroAlt}
          fill
          preload
          sizes="100vw"
          className="object-cover object-[60%_center]"
        />
        <div className="absolute inset-0 bg-neutral-950/75 md:bg-transparent md:bg-gradient-to-r md:from-neutral-950 md:via-neutral-950/80 md:to-neutral-950/20" />
        <div className="relative z-10 max-w-[1080px] mx-auto px-6 pt-28 pb-16 md:pt-40 md:pb-28">
          <p className="text-white text-base font-bold mb-4">{offer.name}</p>
          <h1
            className="text-5xl sm:text-6xl md:text-7xl text-white uppercase leading-[1.05] mb-6 max-w-3xl text-balance"
            style={display}
          >
            {offer.headline} <span className="text-red-600">{offer.headlineAccent}</span>
          </h1>
          <p className="text-neutral-200 text-lg md:text-xl leading-relaxed max-w-xl mb-8">
            {offer.intro}
          </p>
          <p className="flex flex-wrap items-baseline gap-x-3 mb-6">
            <span className="text-white text-6xl" style={display}>
              ${offer.price}
            </span>
            <span className="text-neutral-200 text-lg">{offer.priceNote}</span>
          </p>
          <OfferButton {...cta} className="w-full sm:w-auto" />
          <ul className="flex flex-col sm:flex-row sm:flex-wrap gap-x-8 gap-y-2 mt-8 text-neutral-200">
            {offer.facts.map((fact) => (
              <li key={fact} className="border-l-2 border-red-600 pl-3">
                {fact}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div>
        {/* What's included */}
        <section className="bg-neutral-900 py-20 px-6">
          <div className="max-w-[1080px] mx-auto grid md:grid-cols-[1fr_1.6fr] gap-10 md:gap-16">
            <h2 className={h2} style={display}>
              {offer.includesHeading}
            </h2>
            <dl className="divide-y divide-white/10 border-y border-white/10">
              {offer.includes.map((item) => (
                <div key={item.title} className="py-6">
                  <dt className="text-white text-xl font-bold mb-1">{item.title}</dt>
                  <dd className="text-neutral-300 leading-relaxed">{item.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* How it goes */}
        <section className="py-20 px-6">
          <div className="max-w-[1080px] mx-auto grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <div>
              <h2 className={`${h2} mb-10`} style={display}>
                {offer.stepsHeading}
              </h2>
              <ol className="space-y-8">
                {offer.steps.map((step) => (
                  <li key={step.title}>
                    <h3 className="text-white text-xl font-bold mb-1">{step.title}</h3>
                    <p className="text-neutral-300 leading-relaxed">{step.body}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="relative w-full aspect-[4/5]">
              <Image
                src={offer.sideImage}
                alt={offer.sideAlt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Class times */}
        <section className="bg-neutral-900 py-20 px-6">
          <div className="max-w-[1080px] mx-auto">
            <h2 className={`${h2} mb-3`} style={display}>
              Pick your class times
            </h2>
            <p className="text-neutral-300 mb-8">
              Times can change around holidays.{" "}
              <a href="/schedule" className="text-white underline underline-offset-4">
                See the live schedule
              </a>
              .
            </p>
            <dl className="divide-y divide-white/10 border-y border-white/10">
              {weeklyClasses.map(({ day, classes }) => (
                <div key={day} className="py-4 grid sm:grid-cols-[10rem_1fr] gap-1">
                  <dt className="text-white font-bold">{day}</dt>
                  <dd className="text-neutral-300 flex flex-col sm:flex-row sm:flex-wrap gap-x-10 gap-y-1">
                    {classes.map((c) => (
                      <span key={c}>{c}</span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Coach */}
        <section className="py-20 px-6">
          <div className="max-w-[1080px] mx-auto grid md:grid-cols-2 gap-10 md:gap-16 items-center">
            <Image
              src="/kaos-coach-criss.jpg"
              alt="Criss Moosman, head coach at KAOSMT"
              width={2048}
              height={1360}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="w-full h-auto"
            />
            <div>
              <h2 className={`${h2} mb-6`} style={display}>
                Your coach, Criss Moosman
              </h2>
              <p className="text-neutral-300 text-lg leading-relaxed mb-4">
                Criss started boxing and kickboxing at ten and went on to compete
                in professional Muay Thai and MMA. After serving in the Army&apos;s
                3/75 Ranger Regiment, Criss spent nearly a decade coaching in
                Phoenix.
              </p>
              <p className="text-neutral-300 text-lg leading-relaxed">
                Now that coaching is here in Helena, for beginners as much as
                competitors.
              </p>
            </div>
          </div>
        </section>

        {/* Questions */}
        <section className="bg-neutral-900 py-20 px-6">
          <div className="max-w-2xl mx-auto">
            <h2 className={`${h2} mb-8`} style={display}>
              Before you start
            </h2>
            <div className="divide-y divide-white/10 border-y border-white/10">
              {offer.faqs.map((faq) => (
                <details key={faq.q} className="group">
                  <summary className="flex items-center justify-between gap-4 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden text-white text-lg font-bold">
                    {faq.q}
                    <span
                      aria-hidden="true"
                      className="text-red-600 text-2xl leading-none group-open:rotate-45 transition-transform motion-reduce:transition-none"
                    >
                      +
                    </span>
                  </summary>
                  <p className="pb-5 text-neutral-300 leading-relaxed">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Closing */}
        <section className="py-20 px-6 text-center">
          <h2 className={`${h2} max-w-3xl mx-auto mb-8 text-balance`} style={display}>
            {offer.closing}
          </h2>
          <div className="hidden md:block">
            <OfferButton {...cta} />
          </div>
          <p className="text-neutral-300 md:mt-8">
            KAOSMT, 3023 Bozeman Avenue, Helena, MT 59601
          </p>
          <p className="mt-2">
            <a href="/contact" className="text-white underline underline-offset-4">
              Ask us a question first
            </a>
          </p>
        </section>

        {/* Phone: takes over from the hero button once you scroll past it */}
        <div className="md:hidden sticky bottom-0 z-40 bg-neutral-950 border-t border-white/10 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] flex items-center gap-4">
          <span className="text-white text-3xl" style={display}>
            ${offer.price}
          </span>
          <OfferButton {...cta} className="flex-1 !px-4 !py-3" />
        </div>
      </div>
    </main>
  );
}
