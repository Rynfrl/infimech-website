"use client";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Chatbot from "@/components/ui/Chatbot";

// Import Swiper untuk bagian Training & Workshops
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-fade";
import { HiOutlineArrowLeft, HiOutlineArrowRight } from "react-icons/hi";

// Data dummy untuk slider Training & Software
const trainingSlides = [
  {
    id: 1,
    title: "TRAINING & WORKSHOPS",
    description:
      "Providing skill-building sessions on engineering software, design practices, or maintenance topics.",
    image: "/images/services/training.webp",
  },
  {
    id: 2,
    title: "SOFTWARE PROFICIENCY",
    description:
      "Skilled in CFD tools like OpenFOAM, including meshing (SnappyHexMesh) and visualization (ParaView).",
    image: "/images/services/software.webp",
  },
];

export default function ServicesPage() {
  return (
    <main className="relative min-h-screen flex flex-col bg-[#F8F9FB]">
      <Navbar />

      {/* --- 1. HERO SECTION (Dengan Efek Angled Clip-Path) --- */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center pt-20 overflow-hidden">
        {/* Background Image Dasar */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/services/hero-services.webp"
            alt="Industrial Plant"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Shape Miring Gelap (Kiri) menggunakan clip-path */}
        <div
          className="absolute inset-y-0 left-0 w-full md:w-[70%] lg:w-[60%] bg-[#1A3F65]/90 z-10"
          style={{ clipPath: "polygon(0 0, 100% 0, 75% 100%, 0% 100%)" }}
        ></div>

        <div className="container mx-auto px-6 relative z-20 w-full max-w-7xl">
          <div className="max-w-2xl text-white">
            {/* Breadcrumb */}
            <div className="inline-flex items-center gap-2 border border-white/40 bg-white/10 backdrop-blur-sm px-5 py-2 rounded-full mb-8">
              <Link href="/" className="font-bold text-sm hover:underline">
                Home
              </Link>
              <span className="text-sm">›</span>
              <span className="text-sm">Services</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black mb-6 uppercase drop-shadow-md">
              OUR
              <br />
              SERVICES
            </h1>

            <p className="text-lg md:text-xl text-white/90 leading-relaxed max-w-xl font-medium">
              The services we provide include Regular Engineering Services,
              Advanced Engineering Services, and Web-Based Project Management
              Services.
            </p>
          </div>
        </div>
      </section>

      {/* --- 2. SERVICES CATEGORY SECTION --- */}
      <section className="py-24">
        <div className="container mx-auto px-6 max-w-7xl">
          <h2 className="text-4xl md:text-5xl font-black text-center text-[#1F2937] mb-16 uppercase">
            SERVICES
          </h2>

          {/* Grid 3 Kolom */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.1)] transition-shadow">
              <div className="relative h-56 w-full">
                <Image
                  src="/images/services/reg-eng.webp"
                  alt="Regular Engineering"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-black text-black mb-6 leading-tight">
                  Regular Engineering Service
                </h3>
                <ul className="space-y-2 text-gray-600 list-disc ml-5 marker:text-gray-400">
                  <li>Process Simulation</li>
                  <li>Mechanical Design</li>
                  <li>Piping Design</li>
                  <li>Structural Design</li>
                  <li>Instrumentation</li>
                  <li>Electrical</li>
                  <li>Drafting</li>
                  <li>3D Modeling</li>
                  <li>Geotechnical</li>
                </ul>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.1)] transition-shadow">
              <div className="relative h-56 w-full">
                <Image
                  src="/images/services/adv-eng.webp"
                  alt="Advanced Engineering"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-black text-black mb-6 leading-tight">
                  Advanced Engineering Service
                </h3>
                <ul className="space-y-2 text-gray-600 list-disc ml-5 marker:text-gray-400">
                  <li>CFD</li>
                  <li>FEA</li>
                  <li>Vibration Study</li>
                  <li>Dispersion Study</li>
                  <li>Fatigue Study</li>
                  <li>Acoustic Study</li>
                </ul>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.1)] transition-shadow">
              <div className="relative h-56 w-full">
                <Image
                  src="/images/services/other-serv.webp"
                  alt="Other Services"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-black text-black mb-6 leading-tight">
                  Other Services
                </h3>
                <ul className="space-y-2 text-gray-600 list-disc ml-5 marker:text-gray-400">
                  <li>Bid Support</li>
                  <li>Project Support</li>
                  <li>Product Design Support</li>
                  <li>Product Development</li>
                  <li>Engineering Operation</li>
                  <li>Plant Maintenance</li>
                  <li>Expertise Support</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Card Lebar: Web Based Project Management */}
          <div className="mt-12 bg-white rounded-3xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-8 md:p-12 flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/2 relative h-64 md:h-80">
              <Image
                src="/images/services/erp-system.webp"
                alt="ERP System"
                fill
                className="object-contain"
              />
            </div>
            <div className="w-full md:w-1/2">
              <h3 className="text-2xl md:text-3xl font-black text-black mb-6 leading-tight">
                Web Based
                <br />
                Project Management Services
              </h3>
              <ul className="space-y-3 text-gray-600 list-disc ml-5 marker:text-gray-400">
                <li>Implement ERP in Project Management</li>
                <li>Implement EDMS in Project Management</li>
                <li>Implement E-Library</li>
                <li>Custom Engineering Application</li>
                <li>Implement AI Based Technology</li>
                <li>Project Controller Service</li>
                <li>Document Controller Service</li>
                <li>Project Management Services</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* --- 3. TRAINING & WORKSHOPS (Swiper Carousel) --- */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-7xl relative">
          <Swiper
            modules={[Navigation, EffectFade]}
            effect="fade"
            // Tambahkan konfigurasi crossFade agar slide sebelumnya benar-benar memudar
            fadeEffect={{
              crossFade: true,
            }}
            navigation={{ prevEl: ".train-prev", nextEl: ".train-next" }}
            loop={true}
            // Tambahan wajib: atur autoHeight atau overflow hidden agar tidak bocor
            className="w-full overflow-hidden"
          >
            {trainingSlides.map((slide) => (
              // Tambahkan bg-white pada SwiperSlide untuk menutupi jejak bayangan slide di bawahnya
              <SwiperSlide key={slide.id} className="bg-white">
                <div className="flex flex-col-reverse md:flex-row items-center gap-12 md:gap-24 py-4">
                  {/* Bagian Teks Kiri */}
                  <div className="w-full md:w-1/2">
                    <h2 className="text-4xl md:text-5xl font-black text-black mb-6 uppercase">
                      {slide.title}
                    </h2>
                    <p className="text-gray-600 text-lg leading-relaxed mb-12 min-h-[80px]">
                      {slide.description}
                    </p>

                    {/* Tombol Navigasi Kustom */}
                    <div className="flex items-center gap-8">
                      <button className="train-prev text-black hover:text-gray-500 transition-colors cursor-pointer z-10">
                        <HiOutlineArrowLeft className="text-4xl" />
                      </button>
                      <button className="train-next text-black hover:text-gray-500 transition-colors cursor-pointer z-10">
                        <HiOutlineArrowRight className="text-4xl" />
                      </button>
                    </div>
                  </div>

                  {/* Bagian Gambar Kanan */}
                  <div className="w-full md:w-1/2">
                    <div className="relative w-full aspect-[4/3] rounded-[40px] overflow-hidden shadow-2xl">
                      <Image
                        src={slide.image}
                        alt={slide.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* --- 4. OUR SPECIALITIES (Bento Box Layout) --- */}
      <section className="py-24 bg-[#F8F9FB]">
        <div className="container mx-auto px-6 max-w-7xl">
          <h2 className="text-4xl md:text-5xl font-black text-center text-black mb-16 uppercase">
            OUR SPECIALITIES
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Kolom Kiri: Kartu Tinggi (Tinggi penuh menyesuaikan kolom kanan) */}
            <div className="lg:col-span-5 flex flex-col h-full">
              <div className="relative w-full h-[400px] lg:h-full min-h-[500px] rounded-[40px] overflow-hidden shadow-xl group">
                <Image
                  src="/images/services/fluid.webp"
                  alt="Fluid Knowledge"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Kotak Info Gelap di Bawah */}
                <div className="absolute inset-x-4 bottom-4 bg-[#1B1B1B]/95 backdrop-blur-sm p-8 rounded-3xl border border-white/10">
                  <h3 className="text-2xl font-black text-white mb-3 uppercase">
                    FLUID & THERMAL KNOWLEDGE
                  </h3>
                  <p className="text-gray-300 text-[15px] leading-relaxed">
                    Strong grasp of fluid flow, heat transfer, and
                    thermodynamics...
                  </p>
                </div>
              </div>

              {/* Tombol Read More di luar kartu kiri */}
              <div className="mt-8">
                <Link
                  href="#"
                  className="inline-flex items-center gap-4 bg-[#0A2540] hover:bg-[#153b61] text-white font-black text-sm uppercase px-8 py-4 rounded-full transition-colors"
                >
                  READ MORE <HiOutlineArrowRight className="text-xl" />
                </Link>
              </div>
            </div>

            {/* Kolom Kanan: 4 Kartu Tumpuk */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              {/* Row 1 */}
              <div className="relative w-full h-[150px] md:h-[180px] rounded-[30px] overflow-hidden shadow-md group">
                <Image
                  src="/images/services/project-exp.webp"
                  alt="Project Experience"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#0B3A5A]/30"></div>
                {/* Frosted Glass Pill */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="bg-white/80 backdrop-blur-md px-8 py-3 rounded-full shadow-lg">
                    <span className="text-[#0B3A5A] font-black uppercase tracking-wider text-sm md:text-base">
                      PROJECT EXPERIENCE
                    </span>
                  </div>
                </div>
              </div>

              {/* Row 2 */}
              <div className="relative w-full h-[150px] md:h-[180px] rounded-[30px] overflow-hidden shadow-md group">
                <Image
                  src="/images/services/numerical.webp"
                  alt="Numerical Methods"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#0B3A5A]/20"></div>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="bg-white/80 backdrop-blur-md px-8 py-3 rounded-full shadow-lg">
                    <span className="text-[#0B3A5A] font-black uppercase tracking-wider text-sm md:text-base">
                      NUMERICAL METHODS
                    </span>
                  </div>
                </div>
              </div>

              {/* Row 3 */}
              <div className="relative w-full h-[150px] md:h-[180px] rounded-[30px] overflow-hidden shadow-md group">
                <Image
                  src="/images/services/coding.webp"
                  alt="Coding"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#0B3A5A]/20"></div>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="bg-white/80 backdrop-blur-md px-8 py-3 rounded-full shadow-lg">
                    <span className="text-[#0B3A5A] font-black uppercase tracking-wider text-sm md:text-base">
                      CODING
                    </span>
                  </div>
                </div>
              </div>

              {/* Row 4 */}
              <div className="relative w-full h-[150px] md:h-[180px] rounded-[30px] overflow-hidden shadow-md group">
                <Image
                  src="/images/services/validation.webp"
                  alt="Validation"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#0B3A5A]/20"></div>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="bg-white/80 backdrop-blur-md px-8 py-3 rounded-full shadow-lg">
                    <span className="text-[#0B3A5A] font-black uppercase tracking-wider text-sm md:text-base">
                      VALIDATION & OPTIMIZATION
                    </span>
                  </div>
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
