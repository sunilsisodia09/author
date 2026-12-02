
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Feather,
  Sparkles,
} from "lucide-react";

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#f8f6f1] py-20 md:py-28 lg:py-32"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#c5a16a]/10 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-[#74243a]/5 blur-[100px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:gap-24">

        {/* LEFT SIDE - ROUND AUTHOR IMAGE */}
        <div
          className={`relative mx-auto flex w-full max-w-[480px] items-center justify-center py-12 transition-all duration-1000 ease-out lg:mx-0 ${
            visible
              ? "translate-x-0 opacity-100"
              : "-translate-x-12 translate-y-8 opacity-0"
          }`}
        >
          {/* Outer Decorative Circle */}
          <div className="absolute h-[370px] w-[370px] rounded-full border border-[#b58a4b]/40 sm:h-[430px] sm:w-[430px]" />

          {/* Second Circle */}
          <div className="absolute h-[330px] w-[330px] rounded-full border border-[#74243a]/15 sm:h-[390px] sm:w-[390px]" />

          {/* Background Glow */}
          <div className="absolute h-[300px] w-[300px] rounded-full bg-[#c5a16a]/15 blur-3xl sm:h-[360px] sm:w-[360px]" />

          {/* Main Round Image */}
          <div className="group relative z-10 h-[280px] w-[280px] overflow-hidden rounded-full border-[9px] border-white shadow-[0_25px_60px_rgba(53,35,42,0.20)] ring-1 ring-[#b58a4b]/40 transition-all duration-700 hover:scale-[1.03] sm:h-[350px] sm:w-[350px] sm:border-[12px]">

            <Image
              src="/images/author/b.jpg"
              alt="Author Portrait"
              fill
              priority
              sizes="(max-width: 640px) 280px, 350px"
              className="object-cover object-center transition-transform duration-700 group-hover:scale-110"
            />
          </div>

          {/* Floating Stories Badge */}
          <div
            className={`absolute left-0 top-10 z-20 flex items-center gap-3 rounded-xl border border-[#c5a16a]/30 bg-white px-4 py-3 shadow-xl transition-all duration-1000 delay-500 sm:-left-3 sm:top-12 ${
              visible
                ? "translate-x-0 opacity-100"
                : "-translate-x-8 opacity-0"
            }`}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#74243a]/10">
              <BookOpen size={20} className="text-[#74243a]" />
            </div>

            <div>
              <p className="font-serif text-sm font-bold text-[#35232a]">
                Stories
              </p>
              <p className="text-[10px] uppercase tracking-wider text-[#888078]">
                Written with passion
              </p>
            </div>
          </div>

          {/* Floating Writing Badge */}
          <div className="absolute bottom-10 right-0 z-20 flex items-center gap-2 rounded-full border border-[#b58a4b]/25 bg-white px-4 py-3 shadow-xl sm:-right-2">
            <Feather size={18} className="text-[#b58a4b]" />
            <span className="text-xs font-semibold text-[#35232a]">
        WRITER | POET | STORYTELLER
            </span>
          </div>

          {/* Quote Badge */}
          <div
            className={`absolute -bottom-5 left-1/2 z-20 w-[230px] -translate-x-1/2 rounded-xl bg-[#74243a] p-5 shadow-xl transition-all duration-1000 delay-700 sm:-bottom-3 sm:left-auto sm:right-0 sm:translate-x-0 ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <p className="font-serif text-lg italic leading-relaxed text-white">
              "Every word has a story to tell."
            </p>
            <div className="mt-3 h-[2px] w-10 bg-[#c5a16a]" />
          </div>
        </div>

        {/* RIGHT CONTENT SECTION */}
        <div
          className={`relative z-10 pt-8 transition-all duration-1000 delay-200 ease-out lg:pt-0 ${
            visible
              ? "translate-x-0 translate-y-0 opacity-100"
              : "translate-x-12 translate-y-8 opacity-0"
          }`}
        >
          {/* Eyebrow */}
          <div className="mb-6 flex items-center gap-3">
            <span className="h-[2px] w-10 bg-[#c5a16a]" />
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#8c6740]">
              Discover My Story
            </p>
          </div>

          {/* Heading */}
          <h2 className="max-w-xl font-serif text-4xl font-medium leading-[1.2] text-[#35232a] sm:text-5xl lg:text-[58px]">
            Words That
            <span className="block italic text-[#74243a]">
              Connect Hearts
            </span>
            and Inspire Minds
          </h2>

          {/* Animated Underline */}
          <div
            className={`mt-7 h-[3px] rounded-full bg-[#c5a16a] transition-all duration-1000 delay-500 ${
              visible ? "w-24" : "w-0"
            }`}
          />

          {/* Description */}
          <p className="mt-8 text-[15px] leading-8 text-[#77736c] sm:text-base">
            Every story begins with an idea, a feeling, or a moment worth
            remembering. Writing is my way of exploring those moments and
            sharing them with the world.
          </p>

          <p className="mt-5 text-[15px] leading-8 text-[#77736c] sm:text-base">
            Through books, poetry, and thoughtful writing, I aim to create
            meaningful experiences that stay with readers long after the
            final page.
          </p>

          {/* Highlights */}
          <div className="mt-9 grid grid-cols-2 gap-4 border-y border-[#35232a]/10 py-6">
            <div className="group">
              <div className="flex items-center gap-2">
                <BookOpen
                  size={19}
                  className="text-[#b58a4b] transition-transform duration-300 group-hover:-translate-y-1"
                />
                <span className="font-serif text-lg font-semibold text-[#35232a]">
                  Books
                </span>
              </div>
              <p className="mt-2 text-xs leading-6 text-[#888078]">
                Stories that leave a lasting impression.
              </p>
            </div>

            <div className="group">
              <div className="flex items-center gap-2">
                <Feather
                  size={19}
                  className="text-[#b58a4b] transition-transform duration-300 group-hover:-translate-y-1"
                />
                <span className="font-serif text-lg font-semibold text-[#35232a]">
                  Poetry
                </span>
              </div>
              <p className="mt-2 text-xs leading-6 text-[#888078]">
                Emotions expressed through words.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-9 flex flex-wrap items-center gap-6">
            <Link
              href="/about"
              className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full bg-[#74243a] px-8 py-4 text-sm font-semibold tracking-wide text-white shadow-lg transition-all duration-500 hover:-translate-y-1 hover:bg-[#35232a]"
            >
              <span className="absolute inset-0 -translate-x-full bg-[#c5a16a] transition-transform duration-500 group-hover:translate-x-0" />

              <span className="relative z-10 transition-colors group-hover:text-[#35232a]">
                Read My Story
              </span>

              <ArrowUpRight
                size={18}
                className="relative z-10 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#35232a]"
              />
            </Link>

            <span className="font-serif text-sm italic text-[#8c7151]">
              A journey through words...
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
