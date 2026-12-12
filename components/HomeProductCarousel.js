"use client";

import { useRef } from "react";
import Link from "next/link";
import ImageBox from "@/components/ImageBox";
import Reveal from "@/components/Reveal";
import { Arrow } from "@/components/Icons";

function CarouselButton({ direction, onClick }) {
  const isPrevious = direction === "previous";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${isPrevious ? "Previous" : "Next"} product categories`}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy-800 text-navy-800 transition hover:bg-navy-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon-700"
    >
      <Arrow className={`h-5 w-5 ${isPrevious ? "rotate-180" : ""}`} />
    </button>
  );
}

export default function HomeProductCarousel({ categories: productCategories }) {
  const trackRef = useRef(null);

  const scroll = (direction) => {
    const track = trackRef.current;
    const firstCard = track?.querySelector("[data-product-card]");
    if (!track || !firstCard) return;

    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
    track.scrollBy({
      left: direction * (firstCard.getBoundingClientRect().width + gap),
      behavior: "smooth",
    });
  };

  return (
    <>
      <div className="mb-4 flex justify-end gap-3">
        <CarouselButton direction="previous" onClick={() => scroll(-1)} />
        <CarouselButton direction="next" onClick={() => scroll(1)} />
      </div>
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scroll-smooth touch-pan-x scrollbar-hide pb-4"
        role="region"
        aria-label="Product categories"
        tabIndex={0}
      >
        {productCategories.map((product, index) => (
          <Reveal
            key={product.title}
            delay={index * 80}
            direction="zoom"
            className="shrink-0 basis-[78%] snap-start sm:basis-[45%] lg:basis-[24%]"
          >
            <Link
              href={`/products/${product.slug}`}
              data-product-card
              className="group flex h-full flex-col overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <ImageBox
                  src={product.image}
                  alt={product.alt}
                  fill
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-4">
                <h3 className="min-h-10 text-left font-bold leading-5 text-navy-800 group-hover:text-maroon-700">
                  {product.title}
                </h3>
                <p className="mt-1 flex-1 text-left text-sm leading-5 text-slate-600">
                  {product.description}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-maroon-700">
                  Explore category <Arrow className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </>
  );
}
