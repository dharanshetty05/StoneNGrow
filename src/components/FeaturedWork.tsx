
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MoveHorizontal,
  MapPin,
} from "lucide-react";
import {
  useRef,
  useState,
  type PointerEvent,
  type KeyboardEvent,
} from "react";

/* ========================================================================== */
/* TYPES                                                                      */
/* ========================================================================== */

type ProjectImage = {
  src: string;
  alt: string;
};

type BeforeAfterProject = {
  number: string;
  title: string;
  description: string;
  location: string;
  category: string;
  type: "before-after";
  before: string;
  after: string;
};

type GalleryProject = {
  number: string;
  title: string;
  description: string;
  location: string;
  category: string;
  type: "gallery";
  images: ProjectImage[];
};

type Project = BeforeAfterProject | GalleryProject;

/* ========================================================================== */
/* PROJECT DATA                                                               */
/* ========================================================================== */

const projects: Project[] = [
  {
    number: "01",
    title: "Modern Garden Transformation",
    description:
      "A tired rear garden redesigned with clean paving, structured planting and a dedicated outdoor seating area.",
    location: "Cork",
    category: "Garden redesign",
    type: "before-after",
    before: "/Projects/Modern Garden Transformation/Before.png",
    after: "/Projects/Modern Garden Transformation/After.png",
  },
  {
    number: "02",
    title: "Low-Maintenance Family Garden",
    description:
      "A practical family space combining lawn, planting, natural paving and improved boundaries. Designed to give the family room to relax, play and enjoy the garden without demanding constant upkeep.",
    location: "Douglas, Cork",
    category: "Residential landscaping",
    type: "gallery",
    images: [
      {
        src: "/Projects/Family Garden/Wide finished shot.png",
        alt: "Wide finished view of the landscaped family garden",
      },
      {
        src: "/Projects/Family Garden/detail.png",
        alt: "Detail of the finished family garden",
      },
      {
        src: "/Projects/Family Garden/lawn.png",
        alt: "Lawn and planting in the family garden",
      },
    ],
  },
  {
    number: "03",
    title: "Contemporary Patio & Planting",
    description:
      "A compact outdoor space transformed into a simple, welcoming area for relaxing and entertaining. Carefully considered paving and planting bring warmth, structure and purpose to the garden.",
    location: "Ballincollig, Cork",
    category: "Patio & planting",
    type: "gallery",
    images: [
      {
        src: "/Projects/Compact Patio/Wide.png",
        alt: "Wide finished view of the contemporary patio",
      },
      {
        src: "/Projects/Compact Patio/Before.png",
        alt: "Original view of the compact patio",
      },
      {
        src: "/Projects/Compact Patio/Detail.png",
        alt: "Detail of the completed patio and planting",
      },
    ],
  },
];

/* ========================================================================== */
/* DESIGN TOKENS                                                              */
/* ========================================================================== */

const colors = {
  background: "#e9e9e1",
  surface: "#f4f1eb",
  heading: "#25372b",
  body: "#62695f",
  muted: "#85877d",
  accent: "#71836a",
};

const metadataClass =
  "font-sans text-[9px] font-medium uppercase tracking-[0.17em] sm:text-[10px]";

const headingClass =
  "font-sans text-[clamp(2rem,3.1vw,3.25rem)] font-medium leading-[1.08] tracking-[-0.05em] text-[#25372b]";

const bodyClass =
  "font-sans text-[13px] leading-[1.9] text-[#62695f] sm:text-sm sm:leading-7";

/* ========================================================================== */
/* ANIMATION                                                                  */
/* ========================================================================== */

const reveal = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

/* ========================================================================== */
/* MAIN COMPONENT                                                             */
/* ========================================================================== */

export default function FeaturedWork() {
  const shouldReduceMotion = useReducedMotion() ?? false;

  const [featured, familyGarden, patioGarden] = projects;

  if (
    !featured ||
    !familyGarden ||
    !patioGarden ||
    featured.type !== "before-after" ||
    familyGarden.type !== "gallery" ||
    patioGarden.type !== "gallery"
  ) {
    return null;
  }

  const animation = shouldReduceMotion
    ? {
        initial: false as const,
        whileInView: undefined,
      }
    : {
        initial: "hidden" as const,
        whileInView: "visible" as const,
      };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative overflow-hidden bg-[#e9e9e1] text-[#25372b]"
    >
      {/* ================================================================== */}
      {/* SECTION INTRO                                                      */}
      {/* ================================================================== */}

      <div className="mx-auto max-w-[1440px] px-5 pb-12 pt-20 sm:px-8 sm:pb-16 sm:pt-28 lg:px-14 lg:pb-20 lg:pt-36">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.55fr] lg:items-end lg:gap-16">
          <div>
            <motion.p
              {...animation}
              variants={reveal}
              className={`${metadataClass} mb-6 text-[#71836a]`}
            >
              A SELECTION OF OUR WORK
            </motion.p>

            <motion.h2
              id="projects-heading"
              {...animation}
              variants={reveal}
              className="max-w-3xl font-sans text-[clamp(3rem,6vw,6rem)] font-medium leading-[0.98] tracking-[-0.065em] text-[#25372b]"
            >
              Gardens shaped
              <br />
              around{" "}
              <span className="font-medium italic text-[#71836a]">
                living.
              </span>
            </motion.h2>
          </div>

          <motion.div
            {...animation}
            variants={reveal}
            className="flex flex-col gap-5 lg:pb-2"
          >
            <div className="h-px w-12 bg-[#71836a]" />

            <p className="max-w-md font-sans text-[13px] leading-[1.9] text-[#62695f] sm:text-sm sm:leading-8">
              Every outdoor space has its own character. Explore a selection
              of garden transformations shaped by thoughtful design,
              considered materials and an appreciation for the outdoors.
            </p>

            <div className="flex items-center gap-3">
              <span className="h-px w-7 bg-[#71836a]" />
              <span className={metadataClass}>
                THREE RECENT PROJECTS
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ================================================================== */}
      {/* PROJECT 01                                                         */}
      {/* ================================================================== */}

      <ProjectSection
        number={featured.number}
        category={featured.category}
        location={featured.location}
        title={featured.title}
        description={featured.description}
        layout="image-first"
      >
        <BeforeAfter
          before={featured.before}
          after={featured.after}
          reducedMotion={shouldReduceMotion}
        />
      </ProjectSection>

      {/* ================================================================== */}
      {/* PROJECT 02                                                         */}
      {/* ================================================================== */}

      <ProjectSection
        number={familyGarden.number}
        category={familyGarden.category}
        location={familyGarden.location}
        title={familyGarden.title}
        description={familyGarden.description}
        layout="image-first"
      >
        <ProjectGallery
          images={familyGarden.images}
          label={familyGarden.title}
        />
      </ProjectSection>

      {/* ================================================================== */}
      {/* PROJECT 03                                                         */}
      {/* ================================================================== */}

      <ProjectSection
        number={patioGarden.number}
        category={patioGarden.category}
        location={patioGarden.location}
        title={patioGarden.title}
        description={patioGarden.description}
        layout="image-last"
      >
        <ProjectGallery
          images={patioGarden.images}
          label={patioGarden.title}
        />
      </ProjectSection>

      {/* ================================================================== */}
      {/* CLOSING CTA                                                        */}
      {/* ================================================================== */}

      <div className="mx-auto max-w-[1440px] px-5 pb-24 pt-16 sm:px-8 sm:pb-28 lg:px-14 lg:pb-36 lg:pt-24">
        <motion.div
          {...animation}
          variants={reveal}
          className="border-t border-[#25372b]/15 pt-10 sm:pt-12"
        >
          <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
            <div>
              <p className={`${metadataClass} mb-5 text-[#71836a]`}>
                YOUR OUTDOOR SPACE
              </p>

              <h3 className="max-w-xl font-sans text-[clamp(2rem,3.8vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.05em] text-[#25372b]">
                Have a garden in mind?
                <br />
                <span className="italic text-[#71836a]">
                  Let&apos;s shape it.
                </span>
              </h3>
            </div>

            <Link
              href="/work"
              className="group inline-flex min-h-12 items-center gap-5 self-start border-b border-[#25372b]/35 pb-2 font-sans text-[13px] font-medium text-[#25372b] transition-colors duration-300 hover:border-[#71836a] hover:text-[#71836a] sm:self-auto"
            >
              Explore our work

              <ArrowRight
                size={17}
                strokeWidth={1.5}
                className="transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ========================================================================== */
/* REUSABLE PROJECT SECTION                                                  */
/* ========================================================================== */

function ProjectSection({
  number,
  category,
  location,
  title,
  description,
  layout,
  children,
}: {
  number: string;
  category: string;
  location: string;
  title: string;
  description: string;
  layout: "image-first" | "image-last";
  children: React.ReactNode;
}) {
  const shouldReduceMotion = useReducedMotion() ?? false;

  const textContent = (
    <div className="flex flex-col justify-center">
      <div className="mb-7 h-px w-12 bg-[#71836a] sm:mb-9" />

      <p className={`${metadataClass} mb-5 text-[#71836a]`}>
        {category}
      </p>

      <h3 className={headingClass}>
        {title}
      </h3>

      <p className={`mt-5 max-w-md ${bodyClass}`}>
        {description}
      </p>

      <div className="mt-8 flex items-center gap-3 border-t border-[#25372b]/15 pt-5">
        <MapPin
          size={13}
          strokeWidth={1.5}
          className="text-[#71836a]"
          aria-hidden="true"
        />

        <span className={`${metadataClass} text-[#777a70]`}>
          {location}
        </span>
      </div>
    </div>
  );

  const imageContent = (
    <div className="min-w-0">
      {children}
    </div>
  );

  return (
    <motion.article
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView={shouldReduceMotion ? undefined : "visible"}
      viewport={{ once: true, amount: 0.12 }}
      variants={reveal}
      className="relative mx-auto max-w-[1440px] px-5 pb-20 sm:px-8 sm:pb-24 lg:px-14 lg:pb-32"
    >
      {/* Project metadata */}

      <div className="mb-7 flex items-center justify-between gap-4 border-t border-[#25372b]/15 pt-5 sm:mb-10">
        <div className="flex items-center gap-4">
          <span className={`${metadataClass} text-[#71836a]`}>
            PROJECT {number}
          </span>

          <span className="h-3 w-px bg-[#25372b]/20" />

          <span className={`${metadataClass} hidden text-[#85877d] sm:inline`}>
            {category}
          </span>
        </div>

        <span className={`${metadataClass} text-[#85877d]`}>
          {number} / 03
        </span>
      </div>

      {/* Main project layout */}

      <div
        className={`grid items-center gap-9 lg:grid-cols-[1.45fr_0.55fr] lg:gap-16 xl:gap-20 ${
          layout === "image-last"
            ? "lg:grid-cols-[0.55fr_1.45fr]"
            : ""
        }`}
      >
        {layout === "image-first" ? (
          <>
            {imageContent}
            {textContent}
          </>
        ) : (
          <>
            {textContent}
            {imageContent}
          </>
        )}
      </div>
    </motion.article>
  );
}

/* ========================================================================== */
/* PROJECT IMAGE GALLERY                                                     */
/* ========================================================================== */

function ProjectGallery({
  images,
  label,
}: {
  images: ProjectImage[];
  label: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeImage = images[activeIndex] ?? images[0];

  if (!activeImage) return null;

  const changeImage = (direction: 1 | -1) => {
    setActiveIndex(
      (current) => (current + direction + images.length) % images.length
    );
  };

  return (
    <div className="w-full">
      {/* Main image */}

      <div className="group relative aspect-[4/3] overflow-hidden bg-[#deded4] sm:aspect-[16/10]">
        <motion.div
          key={activeImage.src}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45 }}
          className="absolute inset-0"
        >
          <Image
            src={activeImage.src}
            alt={activeImage.alt}
            fill
            priority={activeIndex === 0}
            sizes="(max-width: 1024px) 100vw, 65vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
          />
        </motion.div>

        <div className="absolute left-4 top-4 z-10 bg-[#25372b]/75 px-3 py-2 backdrop-blur-sm">
          <span className="font-sans text-[9px] font-medium tracking-[0.15em] text-white">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(images.length).padStart(2, "0")}
          </span>
        </div>

        {images.length > 1 && (
          <div className="absolute bottom-4 right-4 z-10 flex items-center gap-2">
            <button
              type="button"
              onClick={() => changeImage(-1)}
              aria-label="Previous project image"
              className="flex h-10 w-10 items-center justify-center border border-white/70 bg-[#25372b]/70 text-white backdrop-blur-sm transition-colors hover:bg-[#25372b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronLeft size={17} strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={() => changeImage(1)}
              aria-label="Next project image"
              className="flex h-10 w-10 items-center justify-center border border-white/70 bg-[#25372b]/70 text-white backdrop-blur-sm transition-colors hover:bg-[#25372b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronRight size={17} strokeWidth={1.5} />
            </button>
          </div>
        )}
      </div>

      {/* Thumbnail navigation */}

      {images.length > 1 && (
        <div className="mt-4 flex items-center justify-between gap-4">
          <div className="flex gap-2 sm:gap-3">
            {images.map((image, index) => (
              <button
                key={image.src}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show image ${index + 1} of ${label}`}
                aria-current={activeIndex === index ? "true" : undefined}
                className={`relative h-[58px] w-[76px] overflow-hidden bg-[#deded4] transition-all duration-300 sm:h-[68px] sm:w-[92px] ${
                  activeIndex === index
                    ? "opacity-100 ring-1 ring-[#71836a] ring-offset-2 ring-offset-[#e9e9e1]"
                    : "opacity-55 hover:opacity-100"
                }`}
              >
                <Image
                  src={image.src}
                  alt=""
                  fill
                  sizes="92px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>

          <span className="hidden font-sans text-[9px] font-medium uppercase tracking-[0.13em] text-[#85877d] sm:inline">
            SELECT A VIEW
          </span>
        </div>
      )}
    </div>
  );
}

/* ========================================================================== */
/* BEFORE / AFTER SLIDER                                                      */
/* ========================================================================== */

function BeforeAfter({
  before,
  after,
  reducedMotion,
}: {
  before: string;
  after: string;
  reducedMotion: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);

  const updatePosition = (clientX: number) => {
    const container = containerRef.current;

    if (!container) return;

    const rect = container.getBoundingClientRect();

    if (!rect.width) return;

    const nextPosition = ((clientX - rect.left) / rect.width) * 100;

    setPosition(Math.min(100, Math.max(0, nextPosition)));
  };

  const handlePointerDown = (
    event: PointerEvent<HTMLDivElement>
  ) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    event.currentTarget.setPointerCapture(event.pointerId);
    updatePosition(event.clientX);
  };

  const handlePointerMove = (
    event: PointerEvent<HTMLDivElement>
  ) => {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;

    updatePosition(event.clientX);
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLDivElement>
  ) => {
    let nextPosition = position;

    switch (event.key) {
      case "ArrowLeft":
      case "ArrowDown":
        nextPosition -= 2;
        break;

      case "ArrowRight":
      case "ArrowUp":
        nextPosition += 2;
        break;

      case "Home":
        nextPosition = 0;
        break;

      case "End":
        nextPosition = 100;
        break;

      default:
        return;
    }

    event.preventDefault();
    setPosition(Math.min(100, Math.max(0, nextPosition)));
  };

  return (
    <div className="w-full">
      <div
        ref={containerRef}
        className="relative aspect-[4/3] cursor-ew-resize touch-none select-none overflow-hidden bg-[#deded4] sm:aspect-[16/10]"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onKeyDown={handleKeyDown}
        role="slider"
        aria-label="Compare garden before and after transformation"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        aria-valuetext={`${Math.round(position)} percent showing original garden`}
        tabIndex={0}
      >
        {/* Completed garden */}

        <Image
          src={after}
          alt="Completed modern garden transformation"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 65vw"
          className="pointer-events-none object-cover"
        />

        {/* Original garden */}

        <div
          className="pointer-events-none absolute inset-0"
          style={{
            clipPath: `inset(0 ${100 - position}% 0 0)`,
          }}
        >
          <Image
            src={before}
            alt=""
            fill
            sizes="(max-width: 1024px) 100vw, 65vw"
            className="object-cover"
          />
        </div>

        {/* Divider */}

        <div
          className="pointer-events-none absolute inset-y-0 z-10 w-px bg-white shadow-[0_0_10px_rgba(0,0,0,0.2)]"
          style={{ left: `${position}%` }}
          aria-hidden="true"
        />

        {/* Slider handle */}

        <div
          className="pointer-events-none absolute top-1/2 z-20 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/80 bg-[#25372b]/85 text-white shadow-lg backdrop-blur-sm sm:h-12 sm:w-12"
          style={{ left: `${position}%` }}
          aria-hidden="true"
        >
          <MoveHorizontal size={18} strokeWidth={1.5} />
        </div>

        {/* Labels */}

        <span className="pointer-events-none absolute left-4 top-4 z-20 bg-[#25372b]/75 px-3 py-2 font-sans text-[9px] font-medium tracking-[0.15em] text-white backdrop-blur-sm">
          BEFORE
        </span>

        <span className="pointer-events-none absolute right-4 top-4 z-20 bg-[#f4f1eb]/90 px-3 py-2 font-sans text-[9px] font-medium tracking-[0.15em] text-[#25372b] backdrop-blur-sm">
          AFTER
        </span>
      </div>

      {/* Slider caption */}

      <div className="mt-4 flex items-center justify-between gap-3">
        <span className={`${metadataClass} text-[#85877d]`}>
          ORIGINAL
        </span>

        <span className="text-center font-sans text-[9px] font-medium uppercase tracking-[0.12em] text-[#85877d]">
          {reducedMotion ? "DRAG TO COMPARE" : "DRAG TO EXPLORE"}
        </span>

        <span className={`${metadataClass} text-[#85877d]`}>
          FINISHED
        </span>
      </div>
    </div>
  );
}
