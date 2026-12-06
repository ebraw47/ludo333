"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

export type GalleryShot = {
  src: string;
  alt: string;
  title: string;
  width: number;
  height: number;
};

export default function ScreenshotGallery({
  shots,
  className = "",
  autoPlayMs = 4500,
}: {
  shots: readonly GalleryShot[];
  className?: string;
  autoPlayMs?: number;
}) {
  const [index, setIndex] = useState(0);
  const total = shots.length;

  const goTo = useCallback(
    (next: number) => {
      if (total === 0) return;
      setIndex(((next % total) + total) % total);
    },
    [total],
  );

  const prev = useCallback(() => goTo(index - 1), [goTo, index]);
  const next = useCallback(() => goTo(index + 1), [goTo, index]);

  useEffect(() => {
    if (total <= 1 || autoPlayMs <= 0) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % total);
    }, autoPlayMs);
    return () => window.clearInterval(id);
  }, [autoPlayMs, total]);

  if (total === 0) return null;

  const shot = shots[index];

  return (
    <div className={`relative mx-auto w-full max-w-xl ${className}`}>
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {shots.map((screenshot, i) => (
            <figure
              key={screenshot.src}
              className="w-full flex-shrink-0 px-2"
              aria-hidden={i !== index}
            >
              <div className="mx-auto w-full max-w-[280px] md:max-w-[300px]">
                <div className="relative min-h-[460px] rounded-[3rem] border-[7px] border-[#2A2420] bg-[#090807] p-[6px] shadow-[0_28px_70px_rgba(0,0,0,0.55)] ring-1 ring-[#FFC933]/35 md:min-h-[500px]">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[10px] top-28 h-14 w-[5px] rounded-l bg-[#40372F]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -right-[10px] top-36 h-20 w-[5px] rounded-r bg-[#40372F]"
                  />
                  <div className="absolute left-1/2 top-[6px] z-10 h-6 w-28 -translate-x-1/2 rounded-b-2xl bg-[#090807]">
                    <span className="absolute left-1/2 top-2 h-1.5 w-10 -translate-x-1/2 rounded-full bg-[#332D28]" />
                    <span className="absolute right-4 top-1.5 h-2 w-2 rounded-full bg-[#1D3144]" />
                  </div>
                  <div className="overflow-hidden rounded-[2.35rem] bg-black">
                    <Image
                      src={screenshot.src}
                      alt={screenshot.alt}
                      title={screenshot.title}
                      width={screenshot.width}
                      height={screenshot.height}
                      className="h-auto w-full"
                      priority={i === 0}
                      quality={85}
                      sizes="(max-width: 640px) 280px, 300px"
                    />
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-2 left-1/2 h-1 w-24 -translate-x-1/2 rounded-full bg-white/45"
                  />
                </div>
                <figcaption className="mt-5 text-center font-semibold text-gray-200">
                  {screenshot.title}
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>

      {total > 1 && (
        <>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous screenshot"
            className="absolute left-0 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#FFC933]/40 bg-[#12153A]/90 text-[#FFC933] shadow-lg transition hover:bg-[#FFC933] hover:text-[#12153A]"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next screenshot"
            className="absolute right-0 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#FFC933]/40 bg-[#12153A]/90 text-[#FFC933] shadow-lg transition hover:bg-[#FFC933] hover:text-[#12153A]"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>

          <div
            className="mt-6 flex flex-wrap items-center justify-center gap-1"
            role="tablist"
            aria-label="Screenshot slides"
          >
            {shots.map((item, i) => (
              <button
                key={item.src}
                type="button"
                role="tab"
                aria-label={`Show ${item.title}`}
                aria-selected={i === index}
                aria-current={i === index ? "true" : undefined}
                onClick={() => goTo(i)}
                className="flex h-11 w-11 items-center justify-center rounded-full"
              >
                <span
                  aria-hidden="true"
                  className={`block h-2.5 rounded-full transition-all ${
                    i === index
                      ? "w-8 bg-[#FFC933]"
                      : "w-2.5 bg-gray-500 hover:bg-gray-300"
                  }`}
                />
              </button>
            ))}
          </div>

          <p className="mt-3 text-center text-sm text-gray-400">
            {index + 1} / {total} — {shot.title}
          </p>
        </>
      )}
    </div>
  );
}
