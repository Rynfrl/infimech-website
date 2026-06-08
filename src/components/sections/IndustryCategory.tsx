"use client";
import { useState } from "react";
import Image from "next/image";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";

const industries = [
  { id: 1, title: "Oil & Gas Companies", image: "/images/industry-1.webp" },
  {
    id: 2,
    title: "Power Generation Companies",
    image: "/images/industry-2.webp",
  },
  {
    id: 3,
    title: "Petrochemical and Chemical Processing Plants",
    image: "/images/industry-3.webp",
  },
  { id: 4, title: "Mining Companies", image: "/images/industry-4.webp" },
  { id: 5, title: "EPC Contractors", image: "/images/industry-5.webp" },
  {
    id: 6,
    title: "Manufacturing Industries",
    image: "/images/industry-6.webp",
  },
  { id: 7, title: "Renewable Energy", image: "/images/industry-7.webp" },
];

export default function IndustryCategory() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Fungsi navigasi Prev & Next
  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? industries.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === industries.length - 1 ? 0 : prev + 1));
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  // Fungsi pembantu untuk mendapatkan indeks array yang melingkar (looping)
  const getIndex = (offset: number) => {
    return (currentIndex + offset + industries.length) % industries.length;
  };

  return (
    // Struktur luar mengikuti referensi: py-12 sm:py-16 lg:py-20 bg-white relative overflow-hidden px-4 sm:px-6
    <section
      className="py-12 sm:py-16 lg:py-20 bg-white relative overflow-hidden px-4 sm:px-6"
      id="industry"
    >
      {/* Background Watermark mengikuti letak asli (kanan layar) */}
      <div className="absolute -right-32 md:-right-24 sm:-right-48 lg:-right-56 top-1/2 w-[400px] md:w-[500px] lg:w-[700px] -translate-y-1/2 opacity-20 pointer-events-none z-0">
        <div className="relative w-full h-full aspect-square">
          <Image
            src="/images/logo-white.png"
            alt="Logo Background"
            fill
            className="object-contain"
          />
        </div>
      </div>

      <div className="mx-auto max-w-7xl text-center relative z-10">
        {/* Heading */}
        <h2 className="text-center text-3xl sm:text-4xl md:text-5xl font-semibold text-[#3B6C8D] mb-12 sm:mb-16 lg:mb-20">
          INDUSTRY CATEGORY
        </h2>

        {/* Carousel Wrapper */}
        <div className="relative flex items-center justify-center overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0 pb-4 no-scrollbar">
          <div className="flex items-center justify-center gap-4 sm:gap-6 lg:gap-0 min-w-max lg:min-w-0">
            {/* --- GROUP KIRI (Desktop Saja) --- */}
            <div className="hidden lg:flex items-center mr-[-40px]">
              {/* Gambar 3 (Paling Kiri) */}
              <div
                onClick={() => goToSlide(getIndex(-3))}
                className="relative rounded-[20px] overflow-hidden w-32 h-32 -mr-6 transition-all hover:opacity-80 flex-shrink-0 cursor-pointer"
              >
                <Image
                  src={industries[getIndex(-3)].image}
                  alt={industries[getIndex(-3)].title}
                  fill
                  className="object-cover"
                />
              </div>
              {/* Gambar 2 (Tengah Kiri) */}
              <div
                onClick={() => goToSlide(getIndex(-2))}
                className="relative rounded-[20px] overflow-hidden w-40 h-40 -mr-6 transition-all hover:opacity-80 flex-shrink-0 cursor-pointer"
              >
                <Image
                  src={industries[getIndex(-2)].image}
                  alt={industries[getIndex(-2)].title}
                  fill
                  className="object-cover"
                />
              </div>
              {/* Gambar 1 (Kanan Kiri / Nempel Tengah) */}
              <div
                onClick={() => goToSlide(getIndex(-1))}
                className="relative rounded-[20px] overflow-hidden w-56 h-56 -mr-6 transition-all hover:opacity-80 flex-shrink-0 cursor-pointer"
              >
                <Image
                  src={industries[getIndex(-1)].image}
                  alt={industries[getIndex(-1)].title}
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* --- CENTER ITEM (Gambar Utama) --- */}
            <div className="relative z-50 w-48 h-48 sm:w-64 sm:h-64 lg:w-72 lg:h-72 flex-shrink-0 overflow-hidden rounded-[20px] sm:rounded-[32px] shadow-2xl transition-all duration-500">
              <Image
                src={industries[currentIndex].image}
                alt={industries[currentIndex].title}
                fill
                className="object-cover"
              />

              {/* Overlay Gradient Center */}
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-center px-4 sm:px-6 pb-3 sm:pb-4 pt-8 bg-gradient-to-t from-[#274C77]/90 via-[#274C77]/60 to-transparent">
                <h3 className="text-sm sm:text-lg font-semibold leading-snug text-white text-center">
                  {industries[currentIndex].title}
                </h3>
              </div>
            </div>

            {/* --- GROUP KANAN (Desktop Saja) --- */}
            <div className="hidden lg:flex items-center ml-[-40px]">
              {/* Gambar 1 (Kiri Kanan / Nempel Tengah) */}
              <div
                onClick={() => goToSlide(getIndex(1))}
                className="relative rounded-[20px] overflow-hidden w-56 h-56 z-30 -ml-6 transition-all hover:opacity-80 flex-shrink-0 cursor-pointer"
              >
                <Image
                  src={industries[getIndex(1)].image}
                  alt={industries[getIndex(1)].title}
                  fill
                  className="object-cover"
                />
              </div>
              {/* Gambar 2 (Tengah Kanan) */}
              <div
                onClick={() => goToSlide(getIndex(2))}
                className="relative rounded-[20px] overflow-hidden w-40 h-40 z-20 -ml-6 transition-all hover:opacity-80 flex-shrink-0 cursor-pointer"
              >
                <Image
                  src={industries[getIndex(2)].image}
                  alt={industries[getIndex(2)].title}
                  fill
                  className="object-cover"
                />
              </div>
              {/* Gambar 3 (Paling Kanan) */}
              <div
                onClick={() => goToSlide(getIndex(3))}
                className="relative rounded-[20px] overflow-hidden w-32 h-32 z-10 -ml-6 transition-all hover:opacity-80 flex-shrink-0 cursor-pointer"
              >
                <Image
                  src={industries[getIndex(3)].image}
                  alt={industries[getIndex(3)].title}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* --- PAGINATION & NAVIGATION --- */}
        <div className="mt-8 sm:mt-10 lg:mt-10 flex items-center justify-center gap-4 sm:gap-6">
          <button
            onClick={handlePrev}
            className="text-2xl sm:text-3xl lg:text-3xl text-gray-700 hover:opacity-70 transition cursor-pointer p-2"
          >
            <HiChevronLeft />
          </button>

          <div className="flex gap-1.5 sm:gap-2">
            {industries.map((_, index) => (
              <span
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full transition-all cursor-pointer ${
                  currentIndex === index
                    ? "bg-[#274C77] scale-110"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
              ></span>
            ))}
          </div>

          <button
            onClick={handleNext}
            className="text-2xl sm:text-3xl lg:text-3xl text-gray-700 hover:opacity-70 transition cursor-pointer p-2"
          >
            <HiChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}
