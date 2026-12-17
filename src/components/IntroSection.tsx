
"use client";

import { useRef } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";

const description =
  "From the first conversation to the finishing touches, we bring careful planning, considered materials and skilled craftsmanship together to create an outdoor space that feels right for your home.";

const words = description.split(" ");

const highlightedWords = new Set([
  "careful",
  "planning,",
  "skilled",
  "craftsmanship",
]);

const wordVariants = {
  hidden: {
    opacity: 0,
    y: 14,
    filter: "blur(4px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function IntroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.5,
  });

  const shouldReduceMotion = useReducedMotion();

  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section
      ref={sectionRef}
      id="intro"
      aria-label="Our approach to garden design"
      className="bg-[#f3f1e9] px-6 pt-24 pb-8 sm:px-8 sm:pt-28 sm:pb-10 lg:px-12 lg:pt-32 lg:pb-4"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="mx-auto max-w-[1080px]">

          {/* CENTRAL STATEMENT */}

          <motion.p
            initial={shouldReduceMotion ? false : "hidden"}
            animate={
              shouldReduceMotion
                ? "visible"
                : isInView
                  ? "visible"
                  : "hidden"
            }
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.035,
                  delayChildren: 0.1,
                },
              },
            }}
            className="text-center text-[clamp(1.8rem,3.5vw,3.25rem)] font-medium leading-[1.35] tracking-[-0.045em] text-[#25372b]"
          >
            {words.map((word, index) => (
              <motion.span
                key={`${word}-${index}`}
                variants={wordVariants}
                className={`mr-[0.22em] inline-block ${
                  highlightedWords.has(word)
                    ? "text-[#315c3b]"
                    : ""
                }`}
                aria-hidden="true"
              >
                {word}
              </motion.span>
            ))}
          </motion.p>

          {/* ACCESSIBLE FULL TEXT */}

          <span className="sr-only">
            {description}
          </span>

          {/* SUBTLE CLOSING DETAIL */}

          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, scaleX: 0 }
            }
            animate={
              isInView
                ? { opacity: 1, scaleX: 1 }
                : {}
            }
            transition={{
              duration: shouldReduceMotion ? 0 : 0.8,
              delay: shouldReduceMotion ? 0 : 1.5,
              ease,
            }}
            className="mx-auto mt-12 h-px w-12 origin-center bg-[#315c3b]"
          />

        </div>
      </div>
    </section>
  );
}
