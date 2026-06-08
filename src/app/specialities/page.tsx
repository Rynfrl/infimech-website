import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Chatbot from "@/components/ui/Chatbot";

export default function SpecialitiesPage() {
  return (
    <main className="relative min-h-screen flex flex-col bg-[#F8F9FB] font-sans">
      <Navbar />

      {/* --- 1. HERO SECTION --- */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center pt-20 overflow-hidden">
        {/* Background Image Dasar */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/specialities/hero-bg.webp"
            alt="Bridge Structure"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Konten Hero */}
        <div className="container mx-auto px-6 relative z-20 w-full max-w-7xl mt-12 md:mt-0">
          <div className="max-w-3xl">
            {/* Breadcrumb */}
            <div className="inline-flex items-center gap-2 bg-[#7086A5]/50 backdrop-blur-md px-5 py-2 rounded-full mb-8 border border-white/20 shadow-md">
              <Link
                href="/"
                className="font-bold text-white text-sm hover:underline"
              >
                Home
              </Link>
              <span className="text-white/80 text-sm">›</span>
              <span className="text-white text-sm font-medium">
                Specialities
              </span>
            </div>

            {/* Judul */}
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 uppercase drop-shadow-lg tracking-tight">
              OUR SPECIALITIES
            </h1>

            {/* Kotak Glassmorphism */}
            <div className="bg-[#6B85A1]/60 backdrop-blur-lg border border-white/20 rounded-[32px] p-8 md:p-10 shadow-2xl">
              <p className="text-white text-lg md:text-xl leading-relaxed font-semibold">
                We deliver end-to-end CFD expertise—from fluid-thermal analysis
                and advanced industrial applications to solver optimization,
                OpenFOAM customization, and validation—ensuring efficient and
                data-driven engineering solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- 2. KONTEN UTAMA --- */}
      <section className="py-20 md:py-28 relative z-10 -mt-10">
        <div className="container mx-auto px-6 max-w-7xl">
          <h2 className="text-4xl md:text-5xl font-black text-center text-black mb-16 md:mb-20 uppercase tracking-tight">
            OUR SPECIALITIES
          </h2>

          {/* GRID 1: Dua Kartu dengan Kotak Mengambang (Validation & Numerical) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Kartu Kiri */}
            <div className="relative h-[350px] md:h-[450px] rounded-[40px] overflow-hidden shadow-lg group">
              <Image
                src="/images/specialities/crane.webp"
                alt="Crane"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Kotak Teks Melayang di Bawah */}
              <div className="absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-6 bg-[#F4F6F8]/95 backdrop-blur-sm p-6 md:p-8 rounded-3xl shadow-md transition-transform duration-300 group-hover:-translate-y-2">
                <h3 className="text-xl md:text-2xl font-black text-black mb-2 uppercase">
                  VALIDATION & OPTIMIZATION
                </h3>
                <p className="text-gray-700 text-[15px]">
                  Validating results and improving mesh efficiency.
                </p>
              </div>
            </div>

            {/* Kartu Kanan */}
            <div className="relative h-[350px] md:h-[450px] rounded-[40px] overflow-hidden shadow-lg group">
              <Image
                src="/images/specialities/flare.webp"
                alt="Flare"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Kotak Teks Melayang di Bawah */}
              <div className="absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-6 bg-[#F4F6F8]/95 backdrop-blur-sm p-6 md:p-8 rounded-3xl shadow-md transition-transform duration-300 group-hover:-translate-y-2">
                <h3 className="text-xl md:text-2xl font-black text-black mb-2 uppercase">
                  NUMERICAL METHODS
                </h3>
                <p className="text-gray-700 text-[15px]">
                  Skilled in FVM/FEM and solver setup.
                </p>
              </div>
            </div>
          </div>

          {/* GRID 2: Tata Letak Zig-Zag Horizontal */}
          <div className="flex flex-col gap-12 mb-12">
            {/* Baris 1: Gambar Kiri, Teks Kanan */}
            <div className="flex flex-col md:flex-row bg-white rounded-[40px] overflow-hidden shadow-sm border border-gray-100 group">
              <div className="relative w-full md:w-5/12 h-[250px] md:h-auto overflow-hidden">
                <Image
                  src="/images/specialities/bridge-blue.webp"
                  alt="Blue Bridge"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="w-full md:w-7/12 p-8 md:p-12 lg:p-16 flex flex-col justify-center">
                <h3 className="text-2xl md:text-3xl font-black text-black mb-4 uppercase">
                  FLUID & THERMAL KNOWLEDGE
                </h3>
                <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                  Strong grasp of fluid flow, heat transfer, and thermodynamics
                  for real-world applications.
                </p>
              </div>
            </div>

            {/* Baris 2: Teks Kiri, Gambar Kanan */}
            <div className="flex flex-col md:flex-row-reverse bg-white rounded-[40px] overflow-hidden shadow-sm border border-gray-100 group">
              <div className="relative w-full md:w-5/12 h-[250px] md:h-auto overflow-hidden">
                <Image
                  src="/images/specialities/bridge-cables.webp"
                  alt="Bridge Cables"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="w-full md:w-7/12 p-8 md:p-12 lg:p-16 flex flex-col justify-center">
                <h3 className="text-2xl md:text-3xl font-black text-black mb-4 uppercase">
                  PROJECT EXPERIENCE
                </h3>
                <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                  Industrial CFD work in automotive, HVAC, heat exchangers, and
                  advanced cases.
                </p>
              </div>
            </div>
          </div>

          {/* GRID 3: Tiga Kolom (Coding, Teamwork, Design) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Kartu 1 */}
            <div className="bg-white rounded-[40px] overflow-hidden shadow-sm border border-gray-100 flex flex-col h-full group hover:shadow-md transition-shadow">
              <div className="relative h-64 overflow-hidden rounded-t-[40px]">
                <Image
                  src="/images/specialities/abstract.webp"
                  alt="Coding"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-xl font-black text-black mb-3 uppercase">
                  CODING
                </h3>
                <p className="text-gray-600 text-[15px] leading-relaxed">
                  C++ and scripting for customizing OpenFOAM solvers.
                </p>
              </div>
            </div>

            {/* Kartu 2 */}
            <div className="bg-white rounded-[40px] overflow-hidden shadow-sm border border-gray-100 flex flex-col h-full group hover:shadow-md transition-shadow">
              <div className="relative h-64 overflow-hidden rounded-t-[40px]">
                <Image
                  src="/images/specialities/flare-night.webp"
                  alt="Teamwork"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-xl font-black text-black mb-3 uppercase">
                  TEAMWORK
                </h3>
                <p className="text-gray-600 text-[15px] leading-relaxed">
                  Working with cross-disciplinary teams and technical findings.
                </p>
              </div>
            </div>

            {/* Kartu 3 */}
            <div className="bg-white rounded-[40px] overflow-hidden shadow-sm border border-gray-100 flex flex-col h-full group hover:shadow-md transition-shadow">
              <div className="relative h-64 overflow-hidden rounded-t-[40px]">
                <Image
                  src="/images/specialities/tower.webp"
                  alt="Design"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-xl font-black text-black mb-3 uppercase">
                  DESIGN
                </h3>
                <p className="text-gray-600 text-[15px] leading-relaxed">
                  Using CFD for predictive maintenance and design improvements.
                </p>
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
