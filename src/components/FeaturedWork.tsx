
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent, type KeyboardEvent } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, MoveHorizontal } from "lucide-react";

/* ========================================================================== */
/* TYPES                                                                      */
/* ========================================================================== */


type ProjectImage = {
  src: string;
  alt: string;
};

type BeforeAfterProject = {
  title: string;
  description: string;
  location: string;
  before: string;
  after: string;
};

type GalleryProject = {
  number: string;
  title: string;
  description: string;
  location: string;
  category: string;
  images: ProjectImage[];
};


/* ========================================================================== */
/* PROJECT DATA                                                               */
/* ========================================================================== */

const featuredProject: BeforeAfterProject = {
  title: "Modern Garden Transformation",
  description:
    "A tired rear garden redesigned with clean paving, structured planting and a dedicated outdoor seating area.",
  location: "Cork",
  before: "/Projects/Modern Garden Transformation/Before.png",
  after: "/Projects/Modern Garden Transformation/After.png",
};

const supportingProjects: GalleryProject[] = [
  {
    number: "02",
    title: "Low-Maintenance Family Garden",
    description:
      "A practical family space combining lawn, planting, natural paving and improved boundaries. Designed to give the family room to relax, play and enjoy the garden without demanding constant upkeep.",
    location: "Douglas, Cork",
    category: "Residential landscaping",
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

const metadataClass =
  "text-xs font-medium tracking-[0.12em] text-neutral-400";

const bodyClass =
  "text-sm leading-6 text-neutral-500 sm:text-[15px] sm:leading-7";

/* ========================================================================== */
/* MAIN COMPONENT                                                             */
/* ========================================================================== */

export default function FeaturedWork() {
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

  
const revealClass = () =>
  `transition-[opacity,transform] duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none motion-reduce:translate-y-0 motion-reduce:opacity-100 ${
    isVisible
      ? "translate-y-0 opacity-100"
      : "translate-y-4 opacity-0"
  }`;


  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-labelledby="projects-heading"
      className="bg-[#f4f1eb] px-6 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-36"
    >
      <div className="mx-auto max-w-[1400px]">

        {/* ================================================================ */}
        {/* SECTION INTRO                                                    */}
        {/* ================================================================ */}

        <div className="mb-12 flex flex-col justify-between gap-6 sm:mb-16 lg:flex-row lg:items-end lg:gap-12">

          <div className="max-w-2xl">
            <h2
              id="projects-heading"
              className={`mt-6 max-w-2xl text-4xl font-semibold leading-[1.05] tracking-[-0.045em] text-neutral-900 transition-all duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] sm:text-5xl lg:text-[4.1rem] ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-4 opacity-0"
              } motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none`}
              style={{ transitionDelay: "100ms" }}
            >
              Beautiful outdoor spaces, thoughtfully created.
            </h2>
          </div>

          <p
            className={`max-w-sm text-[15px] leading-7 text-neutral-600 transition-all duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] sm:text-base sm:leading-8 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-4 opacity-0"
            } motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none`}
            style={{ transitionDelay: "250ms" }}
          >
            Take a look at some of the gardens we've transformed across Cork.
          </p>
        </div>

        {/* ================================================================ */}
        {/* FEATURED PROJECT                                                 */}
        {/* ================================================================ */}

        <article
          className={`border-t border-neutral-900/15 pt-5 ${revealClass()}`}
        >

          {/* Project layout */}

          <div className="grid items-center gap-8 lg:grid-cols-[1.55fr_0.75fr] lg:gap-14 xl:gap-20">

            <BeforeAfter
              before={featuredProject.before}
              after={featuredProject.after}
            />

            {/* Project information */}

            <div className="flex flex-col lg:py-8">
              <h3 className="mt-4 max-w-md text-2xl font-semibold leading-tight tracking-[-0.035em] text-neutral-900 sm:text-3xl lg:text-[2.5rem]">
                {featuredProject.title}
              </h3>

              <p className={`mt-5 max-w-md ${bodyClass}`}>
                {featuredProject.description}
              </p>

              <div className="mt-8 flex items-center gap-3 border-t border-neutral-900/15 pt-5">

                <span className={metadataClass}>
                  {featuredProject.location}
                </span>
              </div>
            </div>
          </div>
        </article>

        {/* ================================================================ */}
        {/* SUPPORTING PROJECTS                                              */}
        {/* ================================================================ */}

        <div className="mt-16 border-t border-neutral-900/15 pt-7 sm:mt-20 sm:pt-9 lg:mt-24">

          {/* Supporting projects heading */}

          <div
            className={`mb-8 flex items-end justify-between gap-4 ${revealClass()}`}
          >
            <div>
              <h3 className="mt-3 text-2xl font-semibold tracking-[-0.035em] text-neutral-900 sm:text-3xl">
                More completed projects.
              </h3>
            </div>
          </div>

          {/* Project grid */}

          <div className="grid gap-10 md:grid-cols-2 md:gap-8 lg:gap-12">
            {supportingProjects.map((project, index) => (
              <article
                key={project.number}
                className={`min-w-0 ${revealClass()}`}
                style={{
                  transitionDelay: `${350 + index * 130}ms`,
                }}
              >
                <ProjectGallery project={project} />

                {/* Project information */}

                <div className="mt-5">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className={metadataClass}>
                      {project.category}
                    </span>

                    <span className={metadataClass}>
                      {project.number}
                    </span>
                  </div>

                  <h4 className="text-2xl font-semibold leading-tight tracking-[-0.035em] text-neutral-900">
                    {project.title}
                  </h4>

                  <p className={`mt-3 max-w-lg ${bodyClass}`}>
                    {project.description}
                  </p>

                  <div className="mt-5 flex items-center gap-2">
                    <span className={metadataClass}>
                      {project.location}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* ================================================================ */}
        {/* EXPLORE ALL PROJECTS                                             */}
        {/* ================================================================ */}


{/* CLOSING CTA */}

<div className="mt-16 border-t border-neutral-900/15 pt-10 sm:pt-12">
  <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
    <div>
      <h3 className="max-w-xl text-3xl font-semibold leading-[1.08] tracking-[-0.045em] text-neutral-900 sm:text-4xl">
        Have a garden in mind?
        <br />
        <span className="italic text-neutral-500">
          Let's shape it.
        </span>
      </h3>
    </div>

    <Link
      href="/work"
      className="group inline-flex min-h-12 items-center gap-5 self-start border-b border-neutral-900/35 pb-2 text-sm font-medium text-neutral-900 transition-colors duration-300 hover:border-neutral-900 hover:text-neutral-500 sm:self-auto"
    >
      Explore our work

      <ArrowUpRight
        size={17}
        strokeWidth={1.5}
        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
        aria-hidden="true"
      />
    </Link>
  </div>
</div>

      </div>
    </section>
  );
}

/* ========================================================================== */
/* SUPPORTING PROJECT GALLERY                                                */
/* ========================================================================== */

function ProjectGallery({
  project,
}: {
  project: GalleryProject;
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeImage = project.images[activeIndex];

  if (!activeImage) return null;

  const changeImage = (direction: 1 | -1) => {
    setActiveIndex(
      (current) =>
        (current + direction + project.images.length) %
        project.images.length
    );
  };

  return (
    <div className="group/gallery min-w-0">

      {/* Main image */}

      <div className="relative aspect-[4/3] overflow-hidden bg-neutral-200">
        <Image
          key={activeImage.src}
          src={activeImage.src}
          alt={activeImage.alt}
          fill
          sizes="(max-width: 767px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover/gallery:scale-[1.025]"
        />

        {/* Image counter */}

        <div className="absolute left-4 top-4 z-10 bg-neutral-900/75 px-3 py-2 backdrop-blur-sm">
          <span className="text-[10px] font-medium tracking-[0.12em] text-white">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(project.images.length).padStart(2, "0")}
          </span>
        </div>

        {/* Navigation */}

        {project.images.length > 1 && (
          <div className="absolute bottom-4 right-4 z-10 flex items-center gap-2">
            <button
              type="button"
              onClick={() => changeImage(-1)}
              aria-label={`Previous image of ${project.title}`}
              className="flex h-9 w-9 items-center justify-center border border-white/70 bg-neutral-900/70 text-white backdrop-blur-sm transition-colors hover:bg-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white motion-reduce:transition-none"
            >
              <ChevronLeft size={16} strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={() => changeImage(1)}
              aria-label={`Next image of ${project.title}`}
              className="flex h-9 w-9 items-center justify-center border border-white/70 bg-neutral-900/70 text-white backdrop-blur-sm transition-colors hover:bg-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white motion-reduce:transition-none"
            >
              <ChevronRight size={16} strokeWidth={1.5} />
            </button>
          </div>
        )}
      </div>

      {/* Image indicators */}

      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {project.images.map((image, index) => (
            <button
              key={image.src}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Show image ${index + 1} of ${project.title}`}
              aria-current={activeIndex === index ? "true" : undefined}
              className={`h-1 rounded-full transition-all duration-300 motion-reduce:transition-none ${
                activeIndex === index
                  ? "w-7 bg-neutral-900"
                  : "w-3 bg-neutral-900/20 hover:bg-neutral-900/50"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ========================================================================== */
/* BEFORE / AFTER SLIDER                                                      */
/* ========================================================================== */

function BeforeAfter({
  before,
  after,
}: {
  before: string;
  after: string;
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

      {/* Comparison image */}

      <div
        ref={containerRef}
        className="relative aspect-[4/3] cursor-ew-resize touch-none select-none overflow-hidden bg-neutral-200 sm:aspect-[16/10]"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onKeyDown={handleKeyDown}
        role="slider"
        aria-label="Compare the original and completed garden"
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
          className="pointer-events-none absolute top-1/2 z-20 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/80 bg-neutral-900/85 text-white shadow-lg backdrop-blur-sm sm:h-12 sm:w-12"
          style={{ left: `${position}%` }}
          aria-hidden="true"
        >
          <MoveHorizontal size={18} strokeWidth={1.5} />
        </div>

        {/* Labels */}

        <span className="pointer-events-none absolute left-4 top-4 z-20 bg-neutral-900/75 px-3 py-2 text-[10px] font-medium tracking-[0.12em] text-white backdrop-blur-sm">
          BEFORE
        </span>

        <span className="pointer-events-none absolute right-4 top-4 z-20 bg-[#f4f1eb]/90 px-3 py-2 text-[10px] font-medium tracking-[0.12em] text-neutral-900 backdrop-blur-sm">
          AFTER
        </span>
      </div>
    </div>
  );
}
