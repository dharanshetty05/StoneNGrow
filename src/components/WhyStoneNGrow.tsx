
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

/* ========================================================================== */
/* CONTENT                                                                    */
/* ========================================================================== */

const reasons = [
  {
    number: "01",
    title: "Designed around the way you live",
    description:
      "We start with how you want to use your outdoor space. Somewhere to entertain, relax, play or simply enjoy the garden from your kitchen window.",
  },
  {
    number: "02",
    title: "Practical from the ground up",
    description:
      "Layout, materials, drainage and maintenance all matter. Every decision should make sense for the space and the people using it.",
  },
  {
    number: "03",
    title: "Built to stand the test of time",
    description:
      "From carefully selected paving to considered planting, we bring the elements together to create an outdoor space that matures beautifully.",
  },
  {
    number: "04",
    title: "Care in every detail",
    description:
      "The quality of a garden is often found in the finishing touches. We focus on considered materials, neat finishes and careful workmanship.",
  },
];

/* ========================================================================== */
/* DESIGN TOKENS                                                              */
/* ========================================================================== */

const dividerClass = "border-[#777C61]/20";

/* ========================================================================== */
/* MAIN COMPONENT                                                             */
/* ========================================================================== */

export default function WhyStoneNGrow() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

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

  const revealClass = `transition-[opacity,transform] duration-[850ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none motion-reduce:translate-y-0 motion-reduce:opacity-100 ${
    isVisible
      ? "translate-y-0 opacity-100"
      : "translate-y-5 opacity-0"
  }`;

  return (
    <section
      ref={sectionRef}
      id="why-stone-and-grove"
      aria-labelledby="why-heading"
      className="bg-[#f4f1eb] px-6 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36"
    >
      <div className="mx-auto max-w-[1400px]">

        {/* ================================================================ */}
        {/* INTRODUCTION                                                     */}
        {/* ================================================================ */}

        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 xl:grid-cols-[0.75fr_1.25fr] xl:gap-24">

          {/* Left column */}

          <div className="max-w-xl lg:pr-4">

            <h2
              id="why-heading"
              className={`max-w-lg text-4xl font-semibold leading-[1.04] tracking-[-0.05em] text-neutral-900 sm:text-5xl lg:text-[4.2rem] ${revealClass}`}
              style={{ transitionDelay: "100ms" }}
            >
              A better garden starts with a better plan.
            </h2>

            <p
              className={`mt-6 max-w-md text-[15px] leading-7 text-neutral-600 sm:mt-7 sm:text-base sm:leading-8 ${revealClass}`}
              style={{ transitionDelay: "250ms" }}
            >
              Your garden should feel like a natural extension of your home.
              We bring together thoughtful design, practical planning and
              careful workmanship to create outdoor spaces made for living.
            </p>

          </div>

          {/* ============================================================ */}
          {/* FOUR REASONS                                                  */}
          {/* ============================================================ */}

          <div className={`border-t ${dividerClass}`}>

            {reasons.map((reason, index) => (
              <article
                key={reason.number}
                tabIndex={0}
                className={`group/reason relative z-0 overflow-hidden border-b ${dividerClass} ${revealClass} transition-[opacity,transform,background-color,box-shadow] duration-[500ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none lg:-mx-4 lg:px-4 lg:hover:z-10 lg:hover:scale-[1.015] lg:hover:bg-[#354032] lg:hover:shadow-[0_12px_30px_rgba(53,64,50,0.12)] lg:focus-visible:z-10 lg:focus-visible:bg-[#354032] lg:focus-visible:shadow-[0_12px_30px_rgba(53,64,50,0.12)]`}
                style={{
                  transitionDelay: `${300 + index * 60}ms`,
                }}
              >

                {/* Hover accent line */}

                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 top-0 z-10 hidden w-[3px] origin-top scale-y-0 bg-[#A7B09A] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none lg:block lg:group-hover/reason:scale-y-100 lg:group-focus-visible/reason:scale-y-100"
                />

                {/* Number + Content */}

                <div className="grid grid-cols-[30px_minmax(0,1fr)] gap-3 py-7 sm:grid-cols-[56px_1fr] sm:gap-6 sm:py-9 lg:grid-cols-[64px_1fr] lg:gap-8">

                  {/* Number */}

                  <div className="flex items-start pt-1">

                    <span className="text-[13px] font-medium tabular-nums tracking-[0.06em] text-[#777C61] transition-colors duration-500 motion-reduce:transition-none lg:group-hover/reason:text-[#A7B09A] lg:group-focus-visible/reason:text-[#A7B09A]">
                      {reason.number}
                    </span>

                  </div>

                  {/* Content */}

                  <div className="grid min-w-0 gap-2 sm:grid-cols-[minmax(0,0.95fr)_minmax(0,1fr)] sm:gap-7 lg:gap-9">

                    <h3
                      className={`max-w-xs font-medium leading-[1.2] tracking-[-0.035em] text-neutral-900 transition-[color,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                        index === 0
                          ? "text-[1.5rem] sm:text-[1.75rem]"
                          : "text-[1.4rem] sm:text-[1.65rem]"
                      } lg:group-hover/reason:translate-x-1 lg:group-hover/reason:text-[#f4f1eb] lg:group-focus-visible/reason:translate-x-1 lg:group-focus-visible/reason:text-[#f4f1eb]`}
                    >
                      {reason.title}
                    </h3>

                    <p className="max-w-md text-sm leading-[1.7] text-neutral-500 transition-colors duration-500 motion-reduce:transition-none sm:text-[15px] sm:leading-7 lg:group-hover/reason:text-white/70 lg:group-focus-visible/reason:text-white/70">
                      {reason.description}
                    </p>

                  </div>
                </div>

              </article>
            ))}

          </div>

        </div>

        {/* ================================================================ */}
        {/* BOTTOM CTA                                                       */}
        {/* ================================================================ */}

        <div
          className={`mt-12 flex flex-col gap-5 border-t ${dividerClass} pt-7 sm:mt-20 sm:flex-row sm:items-center sm:justify-between sm:pt-10 ${revealClass}`}
          style={{ transitionDelay: "700ms" }}
        >

          <div>
            <p className="text-base font-medium tracking-[-0.02em] text-neutral-900">
              Thinking about changing your outdoor space?
            </p>

            <p className="mt-2 max-w-lg text-sm leading-6 text-neutral-500 sm:text-base">
              Tell us what isn't working with your garden and what you'd like it to become.
            </p>
          </div>

          <Link
            href="/contact"
            className="group/cta inline-flex min-h-12 w-fit shrink-0 items-center gap-3 border-b border-[#777C61]/40 pb-2 text-sm font-medium text-neutral-900 transition-colors duration-300 hover:border-[#777C61] hover:text-[#62694F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#777C61] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f4f1eb]"
          >
            Discuss your garden

            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5 motion-reduce:transition-none"
              strokeWidth={1.5}
            />
          </Link>

        </div>

      </div>
    </section>
  );
}
