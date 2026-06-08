"use client";
import { useState } from "react";
import { HiArrowRight, HiArrowLeft } from "react-icons/hi";

// Data Layanan beserta Konfigurasi Grafik (CSS & SVG)
const servicesData = [
  {
    id: 1,
    title: "Other Services",
    items: [
      "Bid Support",
      "Project Support",
      "Product Design Support",
      "Product Development Support",
      "Engineering Operation Support",
      "Plant Maintenance Analysis Support",
      "Expertise Support",
    ],
    // Konfigurasi Donut Chart untuk "Other Services" (Kiri Atas / 270deg - 360deg)
    chart: {
      highlightBg:
        "conic-gradient(transparent 0deg, transparent 270deg, rgb(147, 197, 253) 270deg, rgb(147, 197, 253) 360deg)",
      svgContent: (
        <>
          <defs>
            <path id="arcOuter_0" d="M 32 160 A 128 128 0 0 1 160 32" />
            <path id="arcMiddle_0" d="M 48 160 A 112 112 0 0 1 160 48" />
          </defs>
          <text
            fill="white"
            fontSize="18"
            fontWeight="700"
            className="text-xs sm:text-sm"
            style={{ letterSpacing: "1px" }}
          >
            <textPath
              href="#arcOuter_0"
              startOffset="50%"
              textAnchor="middle"
              dominantBaseline="text-after-edge"
            >
              OTHER
            </textPath>
          </text>
          <text
            fill="white"
            fontSize="16"
            fontWeight="700"
            className="text-xs sm:text-sm"
            style={{ letterSpacing: "1px" }}
          >
            <textPath
              href="#arcMiddle_0"
              startOffset="50%"
              textAnchor="middle"
              dominantBaseline="text-after-edge"
            >
              SERVICES
            </textPath>
          </text>
        </>
      ),
    },
  },
  {
    id: 2,
    title: "Regular Engineering Service",
    items: [
      "Process Simulation and Modeling",
      "Mechanical Design",
      "Piping Design",
      "Structural Design",
      "Instrumentation & Control Design",
      "Electrical Engineering Service",
      "Drafting",
      "3D Modeling",
      "Geotechnical Engineering Study",
    ],
    // Konfigurasi Donut Chart untuk "Regular Engineering Service" (Kanan Atas / 0deg - 90deg)
    chart: {
      highlightBg:
        "conic-gradient(rgb(37, 99, 235) 0deg, rgb(37, 99, 235) 90deg, transparent 90deg, transparent 360deg)",
      svgContent: (
        <>
          <defs>
            {/* Titik koordinat M & A diubah agar melengkung dari Atas (160,32) ke Kanan (288,160) */}
            <path id="arcOuter_1" d="M 160 32 A 128 128 0 0 1 288 160" />
            <path id="arcMiddle_1" d="M 160 48 A 112 112 0 0 1 272 160" />
            <path id="arcInner_1" d="M 160 64 A 96 96 0 0 1 256 160" />
          </defs>
          <text
            fill="white"
            fontSize="16"
            fontWeight="700"
            style={{ letterSpacing: "1px" }}
          >
            <textPath
              href="#arcOuter_1"
              startOffset="50%"
              textAnchor="middle"
              dominantBaseline="text-after-edge"
            >
              REGULAR
            </textPath>
          </text>
          <text
            fill="white"
            fontSize="14"
            fontWeight="700"
            style={{ letterSpacing: "1px" }}
          >
            <textPath
              href="#arcMiddle_1"
              startOffset="50%"
              textAnchor="middle"
              dominantBaseline="text-after-edge"
            >
              ENGINEERING
            </textPath>
          </text>
          <text
            fill="white"
            fontSize="14"
            fontWeight="700"
            style={{ letterSpacing: "1px" }}
          >
            <textPath
              href="#arcInner_1"
              startOffset="50%"
              textAnchor="middle"
              dominantBaseline="text-after-edge"
            >
              SERVICE
            </textPath>
          </text>
        </>
      ),
    },
  },
  {
    id: 3,
    title: "Advanced Engineering Service",
    items: [
      "Computational Fluid Dynamics (CFD)",
      "Finite Element Analysis (FEA)",
      "Digital Twin",
      "Vibration Study",
      "Dispersion Study",
      "Fatigue Study",
      "Acoustic Study",
    ],
    // Konfigurasi Donut Chart untuk "Advanced Eng. Service" (Kanan Bawah / 90deg - 180deg)
    chart: {
      highlightBg:
        "conic-gradient(transparent 0deg, transparent 90deg, rgb(59, 130, 246) 90deg, rgb(59, 130, 246) 180deg, transparent 180deg, transparent 360deg)",
      svgContent: (
        <>
          <defs>
            {/* Titik koordinat melengkung dari Kanan (288,160) ke Bawah (160,288) */}
            <path id="arcOuter_2" d="M 288 160 A 128 128 0 0 1 160 288" />
            <path id="arcMiddle_2" d="M 272 160 A 112 112 0 0 1 160 272" />
            <path id="arcInner_2" d="M 256 160 A 96 96 0 0 1 160 256" />
          </defs>
          <text
            fill="white"
            fontSize="16"
            fontWeight="700"
            style={{ letterSpacing: "1px" }}
          >
            <textPath
              href="#arcOuter_2"
              startOffset="50%"
              textAnchor="middle"
              dominantBaseline="text-after-edge"
            >
              ADVANCED
            </textPath>
          </text>
          <text
            fill="white"
            fontSize="14"
            fontWeight="700"
            style={{ letterSpacing: "1px" }}
          >
            <textPath
              href="#arcMiddle_2"
              startOffset="50%"
              textAnchor="middle"
              dominantBaseline="text-after-edge"
            >
              ENGINEERING
            </textPath>
          </text>
          <text
            fill="white"
            fontSize="14"
            fontWeight="700"
            style={{ letterSpacing: "1px" }}
          >
            <textPath
              href="#arcInner_2"
              startOffset="50%"
              textAnchor="middle"
              dominantBaseline="text-after-edge"
            >
              SERVICE
            </textPath>
          </text>
        </>
      ),
    },
  },
  {
    id: 4,
    title: "Web Based Project Management",
    items: [
      "Implement ERP in Project Management",
      "Implement EDMS in Project Management",
      "Implement E-Library",
      "Custom Engineering Application",
      "Implement AI Based Technology",
      "Project Controller Service",
      "Document Controller Service",
      "Project Management Services",
    ],
    // Konfigurasi Donut Chart untuk Kiri Bawah (180deg - 270deg)
    chart: {
      highlightBg:
        "conic-gradient(transparent 0deg, transparent 180deg, rgb(96, 165, 250) 180deg, rgb(96, 165, 250) 270deg, transparent 270deg, transparent 360deg)",
      svgContent: (
        <>
          <defs>
            {/* Titik koordinat melengkung dari Bawah (160,288) ke Kiri (32,160) */}
            <path id="arcOuter_3" d="M 160 288 A 128 128 0 0 1 32 160" />
            <path id="arcMiddle_3" d="M 160 272 A 112 112 0 0 1 48 160" />
            <path id="arcInner_3" d="M 160 256 A 96 96 0 0 1 64 160" />
          </defs>
          {/* Teks disusun dalam 3 baris lengkungan */}
          <text
            fill="white"
            fontSize="16"
            fontWeight="700"
            style={{ letterSpacing: "1px" }}
          >
            <textPath
              href="#arcOuter_3"
              startOffset="50%"
              textAnchor="middle"
              dominantBaseline="text-after-edge"
            >
              WEB BASED
            </textPath>
          </text>
          <text
            fill="white"
            fontSize="14"
            fontWeight="700"
            style={{ letterSpacing: "1px" }}
          >
            <textPath
              href="#arcMiddle_3"
              startOffset="50%"
              textAnchor="middle"
              dominantBaseline="text-after-edge"
            >
              PROJECT
            </textPath>
          </text>
          <text
            fill="white"
            fontSize="14"
            fontWeight="700"
            style={{ letterSpacing: "1px" }}
          >
            <textPath
              href="#arcInner_3"
              startOffset="50%"
              textAnchor="middle"
              dominantBaseline="text-after-edge"
            >
              MANAGEMENT
            </textPath>
          </text>
        </>
      ),
    },
  },
];

export default function Services() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? servicesData.length - 1 : prev - 1,
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev === servicesData.length - 1 ? 0 : prev + 1,
    );
  };

  const activeService = servicesData[currentIndex];

  return (
    <section className="pb-20 lg:pb-32 bg-white" id="services">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* --- KOLOM KIRI: Dynamic CSS Donut Chart --- */}
          <div className="flex justify-center lg:justify-end items-center w-full">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
              {/* 1. Base Donut (Statis) */}
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    "conic-gradient(rgb(37, 99, 235) 0deg, rgb(37, 99, 235) 90deg, rgb(59, 130, 246) 90deg, rgb(59, 130, 246) 180deg, rgb(96, 165, 250) 180deg, rgb(96, 165, 250) 270deg, rgb(147, 197, 253) 270deg, rgb(147, 197, 253) 360deg)",
                }}
              ></div>

              {/* 2. Highlight Slice (Dinamis berdasarkan state) */}
              <div
                // key digunakan agar React memicu ulang animasi saat index berubah
                key={`highlight-${activeService.id}`}
                className="absolute inset-0 rounded-full pointer-events-none transition-transform duration-500 animate-in zoom-in-95"
                style={{
                  background: activeService.chart.highlightBg,
                  transform: "scale(1.06)",
                  boxShadow: "rgba(0, 0, 0, 0.35) 0px 18px 36px",
                }}
              ></div>

              {/* 3. Teks Melengkung SVG (Dinamis berdasarkan state) */}
              <svg
                key={`svg-${activeService.id}`}
                className="absolute inset-0 z-10 pointer-events-none animate-in fade-in duration-500"
                viewBox="0 0 320 320"
              >
                {activeService.chart.svgContent}
              </svg>

              {/* 4. Lubang Tengah (Donut Hole) */}
              <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
                <div className="w-36 h-36 sm:w-44 sm:h-44 lg:w-52 lg:h-52 bg-white rounded-full shadow-inner"></div>
              </div>
            </div>
          </div>

          {/* --- KOLOM KANAN: Card Layanan & Navigasi --- */}
          <div className="flex flex-col items-center lg:items-start">
            <div className="bg-brand-light w-full max-w-lg rounded-[32px] p-8 md:p-10 shadow-sm min-h-[440px] flex flex-col transition-all duration-500">
              <h3 className="text-2xl font-bold text-[#36718E] mb-4">
                {activeService.title}
              </h3>
              <div className="h-[2px] w-full bg-[#36718E] mb-6"></div>

              <ul className="space-y-4 text-gray-700 flex-1">
                {activeService.items.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 animate-in slide-in-from-right-2 fade-in duration-300"
                    style={{ animationDelay: `${idx * 50}ms` }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-500 mt-2 shrink-0"></span>
                    <span className="text-[15px]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex gap-4 mt-8 ml-0 lg:ml-10">
              <button
                onClick={handlePrev}
                className="w-12 h-12 rounded-full border border-[#36718E] flex items-center justify-center text-[#36718E] hover:bg-[#36718E] hover:text-white transition-all duration-300"
              >
                <HiArrowLeft className="text-xl" />
              </button>
              <button
                onClick={handleNext}
                className="w-12 h-12 rounded-full border border-[#36718E] flex items-center justify-center text-[#36718E] hover:bg-[#36718E] hover:text-white transition-all duration-300"
              >
                <HiArrowRight className="text-xl" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
