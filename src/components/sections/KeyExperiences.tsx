"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import { HiOutlineArrowLeft, HiOutlineArrowRight } from "react-icons/hi";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

// Data Dummy Key Experiences
const experiences = [
  {
    id: 1,
    title: "High-Performance & Accuracy Advantages",
    image: "/images/exp-1.webp", // Ganti dengan path gambarmu
  },
  {
    id: 2,
    title: "CFD Tools & Numerical Modeling Expertise",
    image: "/images/exp-2.webp",
  },
  {
    id: 3,
    title: "Fluid Flow & Turbulence Modeling Expertise",
    image: "/images/exp-3.webp",
  },
  {
    id: 4,
    title: "Heat Transfer & Thermal Management Expertise",
    image: "/images/exp-4.webp",
  },
  {
    id: 5,
    title: "Multiphase Flow Simulation Expertise",
    image: "/images/exp-5.webp",
  },
  {
    id: 6,
    title: "Combustion & Chemical Reaction Simulation Expertise",
    image: "/images/exp-6.webp",
  },
];

export default function KeyExperiences() {
  return (
    <section className="py-20 lg:py-28 bg-white" id="experiences">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Judul Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#36718E]">
            KEY EXPERIENCES
          </h2>
        </div>

        {/* --- SWIPER CAROUSEL --- */}
        <div className="relative w-full">
          <Swiper
            slidesPerView={1} // Default untuk Mobile
            spaceBetween={24}
            breakpoints={{
              // Tablet
              768: {
                slidesPerView: 2,
                spaceBetween: 24,
              },
              // Desktop
              1024: {
                slidesPerView: 3,
                spaceBetween: 32,
              },
            }}
            navigation={{
              prevEl: ".exp-prev",
              nextEl: ".exp-next",
            }}
            pagination={{
              el: ".exp-pagination",
              type: "progressbar", // Mengubah titik-titik menjadi garis progres
            }}
            modules={[Pagination, Navigation]}
            className="w-full !pb-8"
          >
            {experiences.map((exp) => (
              <SwiperSlide key={exp.id} className="h-auto">
                {/* Card Container 
                  h-full & flex flex-col memastikan tinggi semua kartu sama 
                  meskipun panjang judul teksnya berbeda-beda.
                */}
                <div className="bg-white border border-gray-100 rounded-[28px] overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.03)] h-full flex flex-col transition-shadow hover:shadow-lg">
                  {/* Gambar Card */}
                  <div className="relative w-full h-[220px] md:h-[240px]">
                    <Image
                      src={exp.image}
                      alt={exp.title}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Konten Text Card */}
                  <div className="p-8 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold text-[#36718E] mb-6 leading-relaxed flex-grow">
                      {exp.title}
                    </h3>

                    {/* Garis Pembatas (Divider) */}
                    <div className="w-full h-[1px] bg-gray-200 mb-6"></div>

                    {/* Tombol Explore More */}
                    <a
                      href="#"
                      className="text-[#36718E] text-[15px] font-semibold hover:text-[#1F4B66] transition-colors inline-flex items-center gap-2"
                    >
                      Explore More <span>→</span>
                    </a>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* --- CUSTOM NAVIGATION & PROGRESS BAR --- */}
          <div className="flex items-center justify-center gap-4 sm:gap-6 mt-12">
            {/* Tombol Kiri */}
            <button className="exp-prev w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-gray-400 flex items-center justify-center text-gray-600 hover:border-black hover:text-black transition-all cursor-pointer z-10">
              <HiOutlineArrowLeft className="text-lg sm:text-xl" />
            </button>

            {/* Progress Bar Container (DIPERBAIKI) */}
            <div className="exp-pagination !relative !top-auto !bottom-auto !left-auto !right-auto !w-24 sm:!w-32 !h-[2px] bg-gray-200 [&>.swiper-pagination-progressbar-fill]:!bg-black rounded-full overflow-hidden z-10 flex-shrink-0"></div>

            {/* Tombol Kanan */}
            <button className="exp-next w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-gray-400 flex items-center justify-center text-gray-600 hover:border-black hover:text-black transition-all cursor-pointer z-10">
              <HiOutlineArrowRight className="text-lg sm:text-xl" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
