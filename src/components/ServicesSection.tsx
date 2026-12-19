
"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";

const services = [
  {
    number: "01",
    title: "Garden Design",
    description:
      "Thoughtful layouts, planting and materials designed around your space, lifestyle and budget.",
    image: "/services/garden-design.png",
    alt: "Thoughtfully designed residential garden with considered planting and landscaping.",
  },
  {
    number: "02",
    title: "Patios & Paving",
    description:
      "Create a practical, durable outdoor area for dining, entertaining and everyday life.",
    image: "/services/patios-paving.png",
    alt: "Natural stone patio and paving in a landscaped residential garden.",
  },
  {
    number: "03",
    title: "Planting & Lawns",
    description:
      "New lawns, planting schemes and finishing touches that bring the whole garden together.",
    image: "/services/planting-lawns.png",
    alt: "Freshly installed lawn and planting in a residential garden.",
  },
  {
    number: "04",
    title: "Fencing & Features",
    description:
      "Fencing, paths, raised beds and other details that add structure, privacy and character.",
    image: "/services/fencing-features.png",
    alt: "Timber fencing and carefully finished garden features.",
  },
];

export default function ServicesSection() {
  const shouldReduceMotion = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;

  const headerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.1,
      },
    },
  };

  const textVariants: Variants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 16,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.7,
        ease,
      },
    },
  };

  const gridVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.13,
        delayChildren: shouldReduceMotion ? 0 : 0.1,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 24,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.8,
        ease,
      },
    },
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-[#f3f1e9] px-6 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-[1400px]">

        {/* SECTION INTRODUCTION */}

        <motion.div
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="mb-8 sm:mb-10"
        >
          <div className="max-w-[850px]">

            <motion.div
              variants={textVariants}
              className="mb-5 flex items-center gap-3"
            >
              <span className="h-px w-7 bg-[#315c3b]" />

              <span className="font-sans text-[10px] font-medium uppercase tracking-[0.17em] text-[#555b51]">
                What we do
              </span>
            </motion.div>

            <motion.h2
              id="services-heading"
              variants={textVariants}
              className="
                font-sans font-medium
                text-[clamp(1.8rem,3.5vw,3.25rem)]
                leading-[1.25]
                tracking-[-0.045em]
                text-[#25372b]
                text-balance
              "
            >
              From a simple refresh to a complete garden transformation.
            </motion.h2>

          </div>

          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, scaleX: 0 }
            }
            whileInView={{
              opacity: 1,
              scaleX: 1,
            }}
            viewport={{ once: true }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.85,
              delay: shouldReduceMotion ? 0 : 0.3,
              ease,
            }}
            className="mt-7 h-px w-full origin-left bg-[#25372b]/15"
          />

        </motion.div>

        {/* FULL-IMAGE SERVICE GRID */}

        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          className="
            grid grid-cols-1 gap-5
            sm:grid-cols-2
            xl:grid-cols-4
            xl:gap-5
          "
        >
          {services.map((service) => (
            <motion.article
              key={service.number}
              variants={cardVariants}
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : { y: -5 }
              }
              transition={{
                duration: 0.4,
                ease,
              }}
              className="
                group relative isolate
                min-h-[420px] overflow-hidden
                bg-[#26372d]
                sm:min-h-[460px]
                xl:min-h-[470px]
              "
            >

              {/* BACKGROUND IMAGE */}

              <motion.div
                initial={{
                  scale: shouldReduceMotion ? 1 : 1.06,
                }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 1.2,
                  ease,
                }}
                className="absolute inset-0"
              >
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes="
                    (min-width: 1280px) 25vw,
                    (min-width: 640px) 50vw,
                    100vw
                  "
                  className="
                    object-cover
                    transition-transform duration-1000 ease-out
                    group-hover:scale-[1.055]
                    motion-reduce:transition-none
                  "
                />
              </motion.div>

              {/* IMAGE OVERLAY */}

              <div
                aria-hidden="true"
                className="
                  absolute inset-0
                  bg-gradient-to-t
                  from-[#142019]/95
                  via-[#142019]/35 via-55%
                  to-[#142019]/10
                  transition-opacity duration-500
                  group-hover:from-[#142019]/95
                "
              />

              {/* SERVICE NUMBER */}

              <div className="absolute left-6 top-6 z-10 flex items-center gap-3">
                <span className="font-sans text-[11px] font-medium tracking-[0.12em] text-[#f3f1e9]">
                  {service.number}
                </span>

                <span
                  aria-hidden="true"
                  className="h-px w-7 bg-[#8da68a]"
                />
              </div>

              {/* SERVICE CONTENT */}

              <div className="absolute inset-x-0 bottom-0 z-10 p-6 sm:p-7">

                <h3
                  className="
                    font-sans font-medium
                    text-[1.55rem]
                    leading-[1.2]
                    tracking-[-0.045em]
                    text-[#f3f1e9]
                    sm:text-[1.65rem]
                    xl:text-[1.55rem]
                    2xl:text-[1.7rem]
                  "
                >
                  {service.title}
                </h3>

                <p
                  className="
                    mt-3
                    font-sans text-[12px]
                    leading-[1.8]
                    text-[#f3f1e9]/85
                    sm:text-[13px]
                  "
                >
                  {service.description}
                </p>

              </div>

            </motion.article>
          ))}
        </motion.div>

        {/* FINAL CTA - UNCHANGED */}

        <div className="mt-12 bg-[#e9eee5] px-7 py-9 sm:mt-14 sm:px-10 sm:py-11 lg:mt-14 lg:px-14 lg:py-12">

          <div className="grid gap-7 lg:grid-cols-[1fr_auto] lg:items-center">

            <div className="max-w-[650px]">
              <h3 className="font-sans text-[1.65rem] font-medium leading-[1.2] tracking-[-0.045em] text-[#25372b] sm:text-3xl lg:text-[2.25rem]">
                Let&apos;s talk about your garden.
              </h3>

              <p className="mt-3 font-sans text-xs leading-7 text-[#666e65] sm:text-[13px]">
                Tell us what you have in mind. We&apos;d love
                to hear about your project.
              </p>
            </div>

            <Link
              href="/contact"
              className="group/cta inline-flex w-fit shrink-0 items-center gap-5 rounded-full bg-[#315C3B] py-1.5 pl-6 pr-1.5 font-sans text-xs font-medium text-white transition-colors duration-300 hover:bg-[#254b30] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315C3B] focus-visible:ring-offset-4"
            >
              <span>Start a conversation</span>

              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f4f1eb] text-[#315C3B] transition-transform duration-300 group-hover/cta:scale-105">
                <ArrowUpRight
                  className="h-[17px] w-[17px]"
                  strokeWidth={1.7}
                />
              </span>
            </Link>

          </div>
        </div>

      </div>
    </section>
  );
}
