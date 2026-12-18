
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const services = [
  {
    number: "01",
    title: "Garden Design",
    description:
      "Thoughtful layouts, planting and materials shaped around your outdoor space, lifestyle and budget.",
    image: "/services/garden-design.png",
    alt: "Landscape designer planning a residential garden",
  },
  {
    number: "02",
    title: "Patios & Paving",
    description:
      "Well-planned patios and durable paving that create a natural setting for dining, entertaining and everyday life.",
    image: "/services/patios-paving.png",
    alt: "Landscaper laying paving in a residential garden",
  },
  {
    number: "03",
    title: "Planting & Lawns",
    description:
      "New lawns, considered planting schemes and carefully chosen details that bring the garden together.",
    image: "/services/planting-lawns.png",
    alt: "Landscaper planting shrubs in a landscaped garden",
  },
  {
    number: "04",
    title: "Fencing & Features",
    description:
      "Fencing, pathways, raised beds and garden features that add privacy, structure and character to your space.",
    image: "/services/fencing-features.png",
    alt: "Timber fencing being installed in a residential garden",
  },
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeService, setActiveService] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  /* ====================================================================== */
  /* MOBILE / TABLET SERVICE CARDS                                          */
  /* ====================================================================== */

  const renderServiceCard = (
    service: (typeof services)[number],
    duplicate = false
  ) => (
    <article
      key={`${service.number}-${duplicate ? "duplicate" : "original"}`}
      className="services-marquee-card group/service shrink-0"
    >
      <Link
        href="/contact"
        tabIndex={duplicate ? -1 : undefined}
        aria-label={
          duplicate ? undefined : `Enquire about ${service.title}`
        }
        className="block h-full overflow-hidden rounded-xl border border-neutral-900/[0.07] bg-[#faf9f6] transition-all duration-500 hover:-translate-y-1 hover:border-neutral-900/15 hover:shadow-[0_16px_40px_rgba(0,0,0,0.07)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-4 focus-visible:ring-offset-[#f4f1eb]"
      >
        <div className="relative aspect-[5/4] overflow-hidden bg-[#e8e5dd]">
          <Image
            src={service.image}
            alt={duplicate ? "" : service.alt}
            fill
            sizes="(max-width: 639px) 82vw, (max-width: 1023px) 44vw, 370px"
            className="object-cover transition-transform duration-[1000ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/service:scale-[1.045] motion-reduce:transition-none"
          />

          <span className="absolute left-4 top-4 flex h-9 min-w-9 items-center justify-center rounded-full border border-white/40 bg-[#f4f1eb]/90 px-3 text-[11px] font-medium tracking-wider text-neutral-800 backdrop-blur-sm">
            {service.number}
          </span>

          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/20 to-transparent opacity-70" />
        </div>

        <div className="flex min-h-[190px] flex-col p-5 sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-[21px] font-medium leading-tight tracking-[-0.04em] text-neutral-900 sm:text-2xl">
              {service.title}
            </h3>

            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-neutral-900/15 transition-all duration-300 group-hover/service:border-neutral-900 group-hover/service:bg-neutral-900 group-hover/service:text-white motion-reduce:transition-none"
            >
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover/service:translate-x-0.5 group-hover/service:-translate-y-0.5 motion-reduce:transition-none"
                strokeWidth={1.5}
              />
            </span>
          </div>

          <p className="mt-3 max-w-sm text-[13px] leading-[1.75] text-neutral-500 sm:text-sm">
            {service.description}
          </p>

          <div className="mt-auto pt-5">
            <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-neutral-400 transition-colors duration-300 group-hover/service:text-neutral-800">
              Explore service
            </span>
          </div>
        </div>
      </Link>
    </article>
  );

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-labelledby="services-heading"
      className="overflow-hidden bg-[#f4f1eb] py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px]">

        {/* ================================================================ */}
        {/* SECTION HEADING                                                  */}
        {/* ================================================================ */}

        <div
          className={`mx-6 grid gap-8 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] sm:mx-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-end lg:gap-12 xl:mx-0 xl:grid-cols-[1.4fr_0.6fr] xl:gap-16 ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          } motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none`}
        >
          <h2
            id="services-heading"
            className="max-w-[850px] text-4xl font-semibold leading-[1.08] tracking-[-0.05em] text-[#25372b] sm:text-5xl lg:text-[2.75rem] xl:text-[4.1rem]"
          >
            Outdoor spaces,
            <br />

            thoughtfully{" "}

            <span className="font-normal italic text-[#71836a] lg:hidden">
              brought to life.
            </span>

            <span className="hidden whitespace-nowrap font-semibold not-italic text-[#425747] lg:inline">
              brought to life.
            </span>
          </h2>

          <p className="max-w-[390px] pb-1 text-sm leading-7 text-neutral-500 sm:text-base sm:leading-8 lg:justify-self-end">
            From the first design decisions to the finishing details, we bring
            together the elements that make a garden practical, welcoming and
            a natural extension of your home.
          </p>
        </div>

        {/* ================================================================ */}
        {/* DESKTOP: INTEGRATED SERVICE EXPLORER                             */}
        {/* ================================================================ */}

        <div
          className={`mx-6 mt-14 overflow-hidden rounded-[3px] border border-[#25372b]/10 bg-[#faf9f6] transition-all duration-1000 delay-200 sm:mx-8 lg:mx-8 lg:mt-20 xl:mx-0 ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0"
          } motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none`}
        >
          <div className="grid lg:grid-cols-[1.08fr_0.92fr]">

            {/* Featured Image */}

            <div className="relative min-h-[420px] overflow-hidden bg-[#e8e5dd] lg:min-h-[540px] xl:min-h-[570px]">
              {services.map((service, index) => (
                <div
                  key={service.number}
                  className={`absolute inset-0 transition-opacity duration-500 ease-in-out motion-reduce:transition-none ${
                    activeService === index
                      ? "z-10 opacity-100"
                      : "z-0 opacity-0"
                  }`}
                  aria-hidden={activeService !== index}
                >
                  <Image
                    src={service.image}
                    alt={activeService === index ? service.alt : ""}
                    fill
                    priority={index === 0}
                    sizes="(min-width: 1280px) 700px, (min-width: 1024px) 55vw, 100vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>

            {/* Service Selection */}

            <div className="flex flex-col justify-center px-5 py-6 sm:px-7 lg:px-6 lg:py-8 xl:px-9 xl:py-10">

              {services.map((service, index) => {
                const isActive = activeService === index;

                return (
                  <button
                    key={service.number}
                    type="button"
                    onMouseEnter={() => setActiveService(index)}
                    onFocus={() => setActiveService(index)}
                    onClick={() => setActiveService(index)}
                    aria-pressed={isActive}
                    aria-label={`${service.title}: show service photograph`}
                    className={`group/service-row relative block w-full rounded-[3px] px-4 py-5 text-left transition-colors duration-300 sm:px-5 sm:py-6 xl:py-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#71836a] ${
                      isActive
                        ? "bg-[#e9eee5]"
                        : "bg-transparent hover:bg-[#f0efe9]"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-4 left-0 top-4 w-[3px] bg-[#71836a] transition-opacity duration-300 ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    />

                    <div className="grid grid-cols-[30px_1fr] gap-3 sm:gap-4">
                      <span
                        className={`pt-1 text-xs tabular-nums transition-colors duration-300 ${
                          isActive
                            ? "text-[#71836a]"
                            : "text-neutral-400"
                        }`}
                      >
                        {service.number}
                      </span>

                      <div className="min-w-0">
                        <h3
                          className={`text-[21px] font-medium leading-tight tracking-[-0.04em] transition-colors duration-300 sm:text-[23px] xl:text-[26px] ${
                            isActive
                              ? "text-[#25372b]"
                              : "text-[#77776f] group-hover/service:text-[#25372b]"
                          }`}
                        >
                          {service.title}
                        </h3>

                        <p className="mt-2.5 max-w-[390px] text-[13px] leading-[1.8] text-neutral-500 sm:text-sm">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ================================================================ */}
        {/* DESKTOP: FINAL CTA                                               */}
        {/* ================================================================ */}

        <div
          className={`mx-6 mt-20 transition-all duration-1000 delay-300 sm:mx-8 lg:mx-8 xl:mx-0 ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          } motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none`}
        >
          <div className="bg-[#e9eee5] px-7 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">

              {/* CTA Copy */}

              <div className="max-w-[650px]">
                <h3 className="text-3xl font-medium leading-[1.12] tracking-[-0.045em] text-[#25372b] sm:text-4xl lg:text-[2.75rem]">
                  Let&apos;s talk about your garden.
                </h3>

                <p className="mt-4 max-w-md text-sm leading-7 text-[#666e65]">
                  Tell us what you have in mind. We&apos;d love to hear about
                  your project.
                </p>
              </div>

              {/* CTA Button */}

              <Link
                href="/contact"
                className="group/cta inline-flex w-fit shrink-0 items-center gap-5 rounded-full bg-[#28613d] py-1.5 pl-6 pr-1.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#204f32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28613d] focus-visible:ring-offset-4 focus-visible:ring-offset-[#e9eee5]"
              >
                <span>Start a conversation</span>

                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f4f1eb] text-[#28613d] transition-transform duration-300 group-hover/cta:scale-105 motion-reduce:transition-none">
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-[17px] w-[17px] transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5 motion-reduce:transition-none"
                    strokeWidth={1.7}
                  />
                </span>
              </Link>

            </div>
          </div>
        </div>

        {/* ================================================================ */}
        {/* MOBILE / TABLET: ORIGINAL INFINITE CAROUSEL                      */}
        {/* ================================================================ */}

        <div
          className={`services-marquee-viewport mt-12 transition-opacity duration-1000 sm:mt-16 lg:hidden ${
            isVisible ? "opacity-100" : "opacity-0"
          } motion-reduce:opacity-100`}
          aria-label="Our landscaping services"
        >
          <div className="services-marquee-track">
            <div className="services-marquee-group" aria-label="Services">
              {services.map((service) =>
                renderServiceCard(service)
              )}
            </div>

            <div
              className="services-marquee-group"
              aria-hidden="true"
            >
              {services.map((service) =>
                renderServiceCard(service, true)
              )}
            </div>
          </div>
        </div>

        {/* ================================================================ */}
        {/* MOBILE / TABLET: ORIGINAL CTA                                    */}
        {/* ================================================================ */}

        <div
          className={`mx-6 mt-12 flex flex-col gap-5 border-t border-neutral-900/10 pt-7 transition-opacity duration-1000 sm:mx-8 sm:mt-16 sm:flex-row sm:items-center sm:justify-between sm:pt-8 lg:hidden ${
            isVisible ? "opacity-100" : "opacity-0"
          } motion-reduce:opacity-100 motion-reduce:transition-none`}
          style={{ transitionDelay: "400ms" }}
        >
          <div>
            <p className="text-base font-medium tracking-[-0.025em] text-neutral-900 sm:text-lg">
              Every garden starts with an idea.
            </p>

            <p className="mt-2 text-sm leading-6 text-neutral-500">
              Tell us what you have in mind and let&apos;s explore what&apos;s
              possible.
            </p>
          </div>

          <Link
            href="/contact"
            className="group/cta inline-flex w-fit shrink-0 items-center gap-4 rounded-full bg-[#28613d] py-1.5 pl-5 pr-1.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#204f32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28613d] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f4f1eb]"
          >
            <span>Tell us about your garden</span>

            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f4f1eb] text-[#28613d] transition-transform duration-300 group-hover/cta:scale-105 motion-reduce:transition-none">
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5 motion-reduce:transition-none"
                strokeWidth={1.7}
              />
            </span>
          </Link>
        </div>

      </div>
    </section>
  );
}
