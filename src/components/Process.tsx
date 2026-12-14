
"use client";

import { useRef } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const steps = [
  {
    number: "01",
    title: "Tell us what you have in mind",
    description:
      "We start with a conversation about your garden, what you want to change and how you'd like to use the space.",
  },
  {
    number: "02",
    title: "Work out the right approach",
    description:
      "We look at the space, discuss your requirements and agree on the layout, materials and work involved before anything begins.",
  },
  {
    number: "03",
    title: "We take care of the work",
    description:
      "Once everything is agreed, our team handles the preparation, construction and finishing, keeping the work organised from start to finish.",
  },
  {
    number: "04",
    title: "Enjoy your finished garden",
    description:
      "You’re left with an outdoor space that looks right, works for everyday life and is built to be enjoyed for years to come.",
  },
];

function TimelineMarker() {
  const markerRef = useRef<HTMLSpanElement>(null);

  const isActive = useInView(markerRef, {
    margin: "-45% 0px -45% 0px",
  });

  return (
    <motion.span
      ref={markerRef}
      className="relative z-10 block h-3.5 w-3.5 shrink-0 rounded-full border-2"
      animate={{
        backgroundColor: isActive ? "#171717" : "#fafafa",
        borderColor: isActive ? "#171717" : "#d4d4d4",
        scale: isActive ? 1.15 : 1,
      }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      aria-hidden="true"
    />
  );
}

export default function Process() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 65%", "end 65%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const progress = shouldReduceMotion
    ? scrollYProgress
    : smoothProgress;

  return (
    <section className="bg-neutral-50">
      <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 sm:py-28 lg:px-10 lg:py-32">

        {/* Section heading */}
        <div className="max-w-3xl">
          <h2 className="text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-neutral-950 sm:text-5xl">
            A straightforward process, from first conversation to finished
            garden.
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-600">
            We keep things simple. You tell us what you want, we work out the
            details together, and our team takes care of the rest.
          </p>
        </div>

        {/* Timeline */}
        <div
          ref={timelineRef}
          className="relative mt-14 md:mt-24"
        >
          {/* Background track */}
          <div
            className="absolute bottom-0 left-[6px] top-0 w-px bg-neutral-200 md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />

          {/* Animated progress */}
          <motion.div
            className="absolute left-[6px] top-0 w-px origin-top bg-neutral-950 md:left-1/2 md:-translate-x-1/2"
            style={{
              height: "100%",
              scaleY: progress,
            }}
            aria-hidden="true"
          />

          <div className="relative">
            {steps.map((step, index) => {
              const isLeft = index % 2 === 0;

              return (
                <article
                  key={step.number}
                  className="relative grid w-full grid-cols-[14px_minmax(0,1fr)] items-start gap-x-5 py-8 first:pt-0 last:pb-0 md:grid-cols-[minmax(0,1fr)_48px_minmax(0,1fr)] md:items-center md:gap-x-8 md:py-20 md:first:pt-0 md:last:pb-0"
                >
                  {/* Timeline marker */}
                  <div className="col-start-1 row-start-1 flex justify-center pt-1.5 md:col-start-2 md:pt-0">
                    <TimelineMarker />
                  </div>

                  {/* Step content */}
                  <motion.div
                    className={`col-start-2 row-start-1 w-full min-w-0 ${
                      isLeft
                        ? "md:col-start-1 md:col-end-2 md:pr-10 md:text-right"
                        : "md:col-start-3 md:col-end-4 md:pl-10 md:text-left"
                    }`}
                    initial={
                      shouldReduceMotion
                        ? false
                        : { opacity: 0, y: 24 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{
                      once: true,
                      amount: 0.35,
                    }}
                    transition={{
                      duration: 0.65,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <div
                      className={`w-full max-w-lg ${
                        isLeft ? "md:ml-auto" : "md:mr-auto"
                      }`}
                    >
                      <span className="text-xs font-medium tracking-[0.12em] text-neutral-400 sm:text-sm">
                        STEP {step.number}
                      </span>

                      <h3 className="mt-2 text-[22px] font-semibold leading-[1.2] tracking-[-0.025em] text-neutral-950 sm:text-3xl">
                        {step.title}
                      </h3>

                      <p className="mt-3 text-[15px] leading-7 text-neutral-600 sm:text-base">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                </article>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-14 flex flex-col gap-6 border-t border-neutral-200 pt-8 sm:flex-row sm:items-center sm:justify-between lg:mt-24">
          <div>
            <p className="text-base font-medium text-neutral-950">
              Have a garden project in mind?
            </p>

            <p className="mt-1 text-sm text-neutral-500">
              Get in touch and tell us what you’re looking to create.
            </p>
          </div>

          <Link
            href="/contact"
            className="group inline-flex w-fit items-center gap-2 rounded-full bg-neutral-950 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
          >
            Discuss your project

            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

      </div>
    </section>
  );
}
