"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, PlayCircle } from "lucide-react";

const carouselItems = [
  {
    type: "image" as const,
    src: "/01jzakkty9f0a1fjnejr4e2vyp.jpg",
    alt: "BNI Wondr HUT Treats - Diskon hingga 79%",
    title: "BNI Wondr HUT Treats",
    subtitle: "Nikmati diskon spesial hingga 79% di berbagai merchant pilihan.",
  },
  {
    type: "image" as const,
    src: "/rejeki-wondr-bni-v5.webp",
    alt: "Rejeki Wondr BNI - Hadiah menarik untuk nasabah",
    title: "Rejeki Wondr BNI",
    subtitle: "Kesempatan memenangkan hadiah mobil, motor, dan gadget mewah.",
  },
  {
    type: "video" as const,
    videoId: "GPR7sTZUBMI",
    title: "wondr by BNI | Selalu ada wondr di sekitarmu",
    subtitle: "Tonton video terbaru kami dan temukan kemudahan perbankan digital.",
  },
];

export default function BannerCarousel() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % carouselItems.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + carouselItems.length) % carouselItems.length);
  }, []);

  useEffect(() => {
    // Increased duration for each slide (10 seconds)
    const timer = setInterval(next, 10000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="py-12 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative group overflow-hidden rounded-3xl shadow-2xl bg-gray-900 aspect-[16/8] md:aspect-[21/9]">
          <div className="relative w-full h-full">
            {carouselItems.map((item, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                  index === current ? "opacity-100 z-10" : "opacity-0 z-0"
                }`}
              >
                {item.type === "image" ? (
                  <div className="relative w-full h-full">
                    <Image
                      src={item.src}
                      alt={item.alt || ""}
                      fill
                      className="object-cover"
                      priority={index === 0}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  </div>
                ) : (
                  <div className="relative w-full h-full">
                    {/* YouTube with sound (mute=0) and without autoplay to comply with browser policies for audible video */}
                    <iframe
                      src={`https://www.youtube.com/embed/${item.videoId}?autoplay=1&mute=0&loop=1&playlist=${item.videoId}&controls=1`}
                      title={item.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="absolute inset-0 w-full h-full"
                    />
                    <div className="absolute inset-0 bg-black/10 pointer-events-none" />
                  </div>
                )}

                {/* Content Overlay */}
                <div className="absolute bottom-12 left-8 md:left-16 z-20 max-w-2xl animate-fade-in-up">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 bg-bni-orange text-white text-[10px] font-bold uppercase tracking-wider rounded-full">
                      {item.type === "video" ? "Video" : "Promotion"}
                    </span>
                    {item.type === "video" && <PlayCircle className="w-5 h-5 text-white/80" />}
                  </div>
                  <h2 className="text-2xl md:text-4xl lg:text-5xl font-extrabold text-white mb-4 leading-tight">
                    {item.title}
                  </h2>
                  <p className="text-sm md:text-lg text-white/80 font-medium">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Controls */}
          <button
            onClick={prev}
            className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30 shadow-xl opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white hover:text-bni-teal z-20"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={next}
            className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30 shadow-xl opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white hover:text-bni-teal z-20"
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Indicators */}
          <div className="absolute bottom-8 right-8 md:right-16 flex gap-3 z-20">
            {carouselItems.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`transition-all duration-500 ${
                  index === current 
                    ? "bg-bni-orange w-10 h-2" 
                    : "bg-white/40 w-2 h-2 hover:bg-white/60"
                } rounded-full`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
