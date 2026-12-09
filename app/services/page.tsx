import type { Metadata } from "next";

import { business, serviceCategories } from "@/lib/config/salonData";
import { ServiceList } from "@/components/sections/ServiceList";
import { faqJsonLd, faqs, JsonLd, seoFacts } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Nail Salon Prices & Services in Algonquin, IL",
  description: `Full price list at ${business.name} in Algonquin: pedicures from $${seoFacts.pediFrom}, manicures from $${seoFacts.maniFrom}, gel, acrylic, dip powder, waxing from $${seoFacts.waxFrom}, and eyelash extensions. Walk-ins welcome.`,
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-line bg-cream">
        <div className="container py-14 text-center md:py-20">
          <p className="flex items-center justify-center gap-3.5 text-xs uppercase tracking-[0.3em] text-ink-muted before:h-px before:w-9 before:bg-ink before:content-['']">
            Our Menu
          </p>
          <h1 className="mt-4 text-[2.75rem] font-normal leading-none text-ink sm:text-6xl">
            Services &amp; <i className="font-normal text-rose">prices.</i>
          </h1>
          <p className="mx-auto mt-5 max-w-[60ch] text-ink-muted sm:text-[17px]">
            Pedicures, manicures, enhancements, waxing, and lashes. All at
            prices that feel fair. Services marked &ldquo;from&rdquo; can change
            with length, coverage, or design. Walk-ins are always welcome.
          </p>
          <nav aria-label="Service categories" className="mt-8 flex flex-wrap justify-center gap-2">
            {serviceCategories.map((category) => (
              <a
                key={category.id}
                href={`#${category.id}`}
                className="rounded-full border-[1.5px] border-line bg-white px-4 py-2 text-[13px] font-bold text-ink transition-colors hover:border-ink"
              >
                {category.name}
              </a>
            ))}
          </nav>
        </div>
      </section>
      <ServiceList />
      <section aria-labelledby="faq" className="border-t border-line bg-cream">
        <div className="container max-w-3xl py-14 md:py-20">
          <h2 id="faq" className="text-[34px] font-normal leading-none text-ink lg:text-[46px]">
            Good to <i className="font-normal text-rose">know.</i>
          </h2>
          <div className="mt-8 divide-y divide-line border-y border-line">
            {faqs.map((faq) => (
              <details key={faq.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-ink">
                  <h3>{faq.q}</h3>
                  <span aria-hidden className="text-xl text-rose transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-ink-muted">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
        <JsonLd data={faqJsonLd()} />
      </section>
    </>
  );
}
