"use client"; // Wajib ditambahkan karena kita menggunakan interaktivitas useState
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Chatbot from "@/components/ui/Chatbot";

// --- DATA PENGALAMAN (Data-driven approach) ---
const experienceData = [
  {
    year: "2019",
    image: "/images/experiences/exp-2019.webp",
    title: "OUR 2019 EXPERIENCES",
    projects: [
      "Numerical Analysis of Wave Shape Blade VAWT (Universitas Siliwangi, Indonesia)",
      "Design and Optimization Design of Water Funnel for Hydro-Kinetics Power Plant (Ministry of Energy and Mineral)",
      "Effect of Mach and Reynolds Number on Heat Transfer of Diffusing Compressor Cascade Airfoil Heat Exchanger (UGM, Indonesia)",
      "Numerical Analysis of Intercooler and Recuperator System of Compressor Gas Turbine (Tokyo Tech, Japan)",
      "Optimization Design of Funnel Effect of Hydrokinetics Power Plant (ESDM, Indonesia)",
      "High Speed Compressible Flow Analysis of Heat Air Foil Exchanger (U-Tokyo, Japan)",
      "Blade Design for Horizontal Axis Wind Turbine with AoA and Enlargement Area of Blade (UGM, Indonesia)",
      "Hybrid Renewable Power Plant of Solar Cell and VAWT (UGM, Indonesia)",
    ],
  },
  {
    year: "2020",
    image: "/images/experiences/exp-2020.webp",
    title: "OUR 2020 EXPERIENCES",
    projects: [
      "Modelling Boiler System Analysis for Multi Mesh Editing (Universitas Gadjah Mada, Indonesia)",
      "Design of Heating Plate and Pipe Twist for Thermo-Hydraulic Analysis (RKIT, India)",
      "Frame and Aerodynamic Analysis of Mitsubishi FE 71 (Dinas Perhubungan Kota Tangerang, Indonesia)",
      "Diameter Effect on Steam Quality of Multiphase Flow in PLTP Unit V Kamojang (Universitas Gadjah Mada - PT. PLN)",
      "Finite Element Analysis of Pressure Vessel Slug (Universitas Negeri Malang, Indonesia)",
      "Design and Optimization R407C & R404C refrigerant for Portable Chiller (PT Western Electric, Indonesia)",
      "Numerical Analysis of Multi-thick Chasing Wall of Water Heater with Rockwool and Glasswool Material (ITS, Indonesia)",
      "Design of Pebble Bed Modular Reactor and Numerical Analysis (University of Michigan, US)",
    ],
  },
  {
    year: "2021",
    image: "/images/experiences/exp-2021.webp",
    title: "OUR 2021 EXPERIENCES",
    projects: [
      "Design of Hydrokinetics Water Turbine for Energy Generating (ITS, Indonesia)",
      "Numerical Simulation of Constrained Melting of Phase Change Material (UB, Indonesia)",
      "Modelling and Analysis of Pressure Drop Pipe Existing Pump Station (PT. Jaya Konstruksi)",
      "Numerical Model of Wankel Rotating Engine for Refrigerator of Reactor (Univ. of Birmingham, UK)",
      "Flow Simulation for Spillway Jatibarang Dam and Dam Break Model (PT. Brantas Abipraya)",
      "Optimasi Flat Plate Heat Exchanger dengan Model CFD (PT. Pertamina, Indonesia)",
      "Design and Analysis Water Treatment Plant Bakauheni Harbour City (PUPR)",
      "Design of Portable Grain Dryer Multi-Capacity (Kementrian Desa, Indonesia)",
    ],
  },
  {
    year: "2022",
    image: "/images/experiences/exp-2022.webp",
    title: "OUR 2022 EXPERIENCES",
    projects: [
      "Design Analysis Geometry of Economizer (PT. IKPT)",
      "Analisis Pemodelan Thermal Storage Tank (PT. BTA)",
      "Analysis of Turbomachinery Performance with Various Shroud (PT. Medco Energy)",
      "Analysis Performing of Blade Modified and Existing Centrifugal Pump (PT. Pupuk Indonesia)",
      "Simulasi Corrugated Heat Exchanger dengan Modifikasi Permukaan (MEPHI - Moscow)",
      "Modelling Analisis Kekuatan Rangka Sepeda Listrik E-Max (PT. JUARA BIKE)",
      "Simulasi Analisis Performa Pressure Vessel LNG PT. PGN (PT. PGN)",
    ],
  },
  {
    year: "2023",
    image: "/images/experiences/exp-2023.webp",
    title: "OUR 2023 EXPERIENCES",
    projects: [
      "Analisis Numerik Performa Data Center Hall SMEP Tier 3 (PT. Matin Perkasa)",
      "Analisis Performa Aliran Fluida pada Sucker Rod Hub Modification (PT. Pertamina Hulu Rokan)",
      "Analisis Numerik Performa Insulasi Dinding Pada Data Center Hall (PT. Seax Indonesia)",
      "Analysis Ducting pada Reheater Model Optimisasi Flue Gas (PT. REB)",
      "Pemodelan Performa Data Center dan Sistem Penghawaan (PT. Jaya Teknik Indonesia)",
      "Air Flow Conditionar and HVAC Model for Public Mall (ARUP)",
      "Analysis Performance of HRSG Aromatic Refinery (PT. REB)",
    ],
  },
  {
    year: "2024",
    image: "/images/experiences/exp-2024.webp",
    title: "OUR 2024 EXPERIENCES",
    projects: [
      "Analisis Pemodelan Biomassa dengan BiomassgasificationFoam (UI)",
      "Oscilating Water Coloumn Desain dengan Helmholtz Resonator (ITS)",
      "Analisis Performa Boiler pada Desain Model Furnace Miring (PT. Indonesia Power)",
      "Analisis Performa Kadar Kimia pada Batu Bara untuk Boiler (PT. Berau Coal)",
      "Analisa Desain dan Perbandingan Software CFD pada OWC (BRIN – BPPT)",
      "Simulasi CFD Performa Pompa dan Desain Aliran Pipa Air Minum (PT. SupraharmoniaC)",
      "Analisis Performa Desain Penampung Air dengan Karbon (PT. Adhi Karya Persada)",
    ],
  },
  {
    year: "2025",
    image: "/images/experiences/exp-2025.webp",
    title: "OUR 2025 EXPERIENCES",
    projects: [
      "Connector Hub Insulation Cable for Data Center - PLN Puslitbang",
      "Adequacy Check Coil Heater Design PKT Unit IV - Tripatra",
      "Spherical Tank Mechanical Calculation - KPI - Tripatra",
      "HVAC Performance of Die Casting Factory TACI - Takenaka Indonesia",
      "Axial Cyclone Separator Design and Performance - MTT ST, Australia",
      "CFU Modelling Calculation and Performance - MTTST, Australia",
      "Desalter Revamping Kapasitas Unit - CFU Unit V - PT. KPI",
      "Test Separator - Production Separator Proces and Mechanical Calculation - Petronas",
    ],
  },
];

export default function ExperiencesPage() {
  // State untuk melacak tahun mana yang sedang aktif (Default: 2019)
  const [activeYear, setActiveYear] = useState("2019");

  // Mencari data yang sesuai dengan tahun yang dipilih
  const activeData =
    experienceData.find((data) => data.year === activeYear) ||
    experienceData[0];

  return (
    <main className="relative min-h-screen flex flex-col bg-[#FAFAFA] font-sans">
      {/* 1. Navbar mengurus Logo Utama dan Menu Sidebar */}
      <Navbar />

      {/* --- 1. HERO SECTION --- */}
      <section className="relative w-full h-screen flex flex-col justify-center pl-[5%] md:pl-[10%] box-border overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/experiences/hero-exp.webp"
            alt="Industrial Plant"
            fill
            className="object-cover object-center"
            priority
          />
        </div>

        {/* CONTENT WRAPPER: position: relative; z-index: 2; */}
        <div className="relative z-[2]">
          {/* BREADCRUMB PILL */}
          <div className="inline-block bg-[rgba(0,0,0,0.4)] px-[15px] py-[5px] rounded-[20px] text-[14px] mb-[15px] backdrop-blur-[4px] text-white">
            <Link href="/" className="hover:underline">
              Home
            </Link>{" "}
            &gt; Experiences
          </div>

          {/* JUDUL H1 */}
          <h1 className="text-white text-[48px] md:text-[70px] leading-[1.1] font-[800] m-0 [text-shadow:0px_2px_10px_rgba(0,0,0,0.3)]">
            OUR <br /> EXPERIENCES
          </h1>
        </div>
      </section>

      {/* --- 2. INTERACTIVE YEAR TABS SECTION --- */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <h2 className="text-3xl md:text-4xl font-black text-center text-black mb-16 uppercase tracking-tight">
            OUR EXPERIENCE YEAR TO YEAR
          </h2>

          <div className="flex flex-col md:flex-row gap-12 lg:gap-20">
            {/* Kolom Kiri: Navigasi Tahun (Vertical Tabs) */}
            <div className="w-full md:w-1/4 lg:w-1/5 flex md:flex-col overflow-x-auto md:overflow-visible gap-2 pb-4 md:pb-0 scrollbar-hide">
              {experienceData.map((item) => (
                <button
                  key={item.year}
                  onClick={() => setActiveYear(item.year)}
                  className={`px-8 py-4 text-left font-black text-2xl transition-all duration-300 flex-shrink-0 md:flex-shrink ${
                    activeYear === item.year
                      ? "bg-[#EEF4FF] text-[#2563EB] border-2 border-[#0F172A] rounded-xl shadow-sm" // Style Aktif
                      : "text-gray-400 hover:text-gray-600 border-2 border-transparent" // Style Inaktif
                  }`}
                >
                  {item.year}
                </button>
              ))}
            </div>

            {/* Kolom Kanan: Konten Proyek sesuai Tahun */}
            <div className="w-full md:w-3/4 lg:w-4/5">
              <div className="bg-white rounded-[32px] overflow-hidden border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all duration-500">
                {/* Gambar Presentasi */}
                <div className="relative w-full h-[250px] md:h-[400px]">
                  <Image
                    src={activeData.image}
                    alt={`Experiences ${activeData.year}`}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Daftar Proyek */}
                <div className="p-8 md:p-12">
                  <h3 className="text-2xl font-black text-[#2563EB] mb-8 uppercase tracking-wide">
                    {activeData.title}
                  </h3>

                  <ul className="space-y-4">
                    {activeData.projects.map((project, index) => (
                      <li key={index} className="flex items-start gap-4">
                        {/* Bullet point biru */}
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] mt-2.5 flex-shrink-0"></span>
                        <span className="text-gray-700 text-base md:text-[17px] leading-relaxed">
                          {project}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER & ELEMEN MELAYANG --- */}
      <Footer />
      <Chatbot />

      <div className="fixed bottom-6 right-6 z-[60]">
        <a
          href="https://wa.me/6281333546332"
          target="_blank"
          rel="noopener noreferrer"
          className="block p-0 rounded-md shadow-lg hover:scale-110 transition-transform duration-300"
        >
          <Image
            src="/images/whatsapp-icon.png"
            alt="Hubungi Kami"
            width={50}
            height={50}
          />
        </a>
      </div>
    </main>
  );
}
