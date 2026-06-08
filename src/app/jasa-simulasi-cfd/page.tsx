import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Chatbot from "@/components/ui/Chatbot";
import Footer from "@/components/layout/Footer";

export default function JasaSimulasiCFD() {
  return (
    <main className="relative min-h-screen flex flex-col bg-black">
      {/* Navbar transparan di atas */}
      <Navbar />

      {/* --- HERO SECTION --- */}
      <section className="relative min-h-screen flex items-center pt-20 pb-12 overflow-hidden">
        {/* Background Image & Overlay Gelap */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/cfd-bg.webp" // Ganti dengan nama file gambarmu
            alt="Fasilitas Pipa Industrial"
            fill
            className="object-cover opacity-70" // Mengurangi opacity gambar asli agar tidak terlalu terang
            priority
          />
          {/* Gradient tambahan agar sisi kiri (tempat teks) lebih gelap dan mudah dibaca */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
        </div>

        {/* Konten Utama */}
        <div className="container mx-auto px-6 relative z-10 w-full max-w-7xl">
          <div className="max-w-3xl">
            {/* Breadcrumb (Home > Simulasi CFD) */}
            <div className="inline-flex items-center gap-2 bg-[#1E3A5F]/60 backdrop-blur-md px-5 py-2 rounded-full mb-6 border border-white/10 shadow-lg">
              <Link
                href="/"
                className="text-white font-bold text-sm hover:underline"
              >
                Home
              </Link>
              <span className="text-white/70 text-sm">›</span>
              <span className="text-white/90 text-sm font-medium">
                Simulasi CFD
              </span>
            </div>

            {/* Judul Besar */}
            {/* Menggunakan font-black untuk ketebalan maksimal (seperti Arial Black) */}
            <h1 className="text-5xl md:text-7xl font-black text-white tracking-wide mb-6 uppercase drop-shadow-lg">
              JASA SIMULASI CFD
            </h1>

            {/* Deskripsi Box (Glassmorphism) */}
            <div className="bg-[#1F3A5A]/70 backdrop-blur-md rounded-[20px] p-6 md:p-8 mb-8 border border-white/5 shadow-2xl">
              <p className="text-white text-lg md:text-xl leading-relaxed font-medium">
                Analisis aliran fluida dengan teknologi CFD terdepan untuk
                mengoptimalkan desain dan performa produk Anda
              </p>
            </div>

            {/* Tombol Aksi */}
            <div className="flex flex-wrap gap-4">
              <a
                href="https://wa.me/6281333546332?text=Halo%20PT%20Infimech,%20saya%20tertarik%20dengan%20Jasa%20Simulasi%20CFD."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#00D084] hover:bg-[#00b370] text-white font-bold py-3.5 px-8 rounded-full transition-colors shadow-[0_0_15px_rgba(0,208,132,0.4)]"
              >
                Konsultasi WhatsApp
              </a>
              <a
                href="#studi-kasus" // Link jangkar (anchor) untuk scroll ke bawah
                className="bg-transparent border border-white/70 hover:bg-white/10 text-white font-bold py-3.5 px-8 rounded-full transition-colors backdrop-blur-sm"
              >
                Lihat Studi Kasus
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION EDUKASI & STUDI KASUS --- */}
      <section id="studi-kasus" className="py-24 bg-[#FAFAFA]">
        <div className="container mx-auto px-6 max-w-5xl">
          {/* --- KOTAK STUDI KASUS SINGKAT --- */}
          {/* Menggunakan bg biru super pudar dan border tipis agar persis seperti gambar */}
          <div className="bg-[#F4F8FB] border border-[#E2EDF3] rounded-[24px] p-8 md:p-12 mb-28 shadow-sm">
            <h2 className="text-2xl font-bold text-[#0F172A] mb-6">
              Studi Kasus Singkat
            </h2>
            <ul className="list-disc ml-5 space-y-4 text-gray-700 text-base md:text-[17px] leading-relaxed marker:text-gray-500">
              <li>
                <strong className="text-[#0F172A] font-semibold">
                  Industri Maritim:
                </strong>{" "}
                Reduksi kebisingan desain kapal & optimasi aliran hull.
              </li>
              <li>
                <strong className="text-[#0F172A] font-semibold">
                  Energi:
                </strong>{" "}
                Optimasi cooling water tank untuk stabilitas termal.
              </li>
              <li>
                <strong className="text-[#0F172A] font-semibold">
                  Dirgantara:
                </strong>{" "}
                Simulasi aerodinamika komponen pesawat (F-16) dengan OpenFOAM
                berlisesni.
              </li>
            </ul>
          </div>

          {/* --- KONTEN TENTANG SIMULASI CFD --- */}
          {/* Lebar teks sedikit dipersempit (max-w-4xl) agar tidak terlalu melebar dan nyaman dibaca */}
          <div className="max-w-4xl mx-auto">
            {/* Header Judul */}
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-6 tracking-tight">
                Tentang Simulasi CFD
              </h2>
              <h3 className="text-lg md:text-xl font-bold text-[#334155]">
                Jasa Simulasi CFD: Memahami Konsep dan Aplikasinya
              </h3>
            </div>

            {/* Paragraf Penjelasan */}
            <div className="space-y-6 text-gray-700 text-base md:text-[17px] leading-relaxed">
              <p>
                Jasa simulasi CFD (Computational Fluid Dynamics) adalah layanan
                yang memanfaatkan teknologi canggih untuk menganalisis dan
                memprediksi perilaku aliran fluida. Dengan menggunakan metode
                numerik dan algoritma komputer, jasa simulasi CFD menawarkan
                model yang akurat tentang bagaimana fluida seperti udara, air,
                atau gas berperilaku ketika berinteraksi dengan permukaan padat.
              </p>
              <p>
                Dalam jasa simulasi CFD, aliran fluida dipecah menjadi
                elemen-elemen kecil yang disebut grid atau mesh. Setiap elemen
                dianalisis menggunakan persamaan matematis yang mendeskripsikan
                perilaku fluida. Jasa simulasi CFD memungkinkan insinyur dan
                ilmuwan untuk memvisualisasikan dinamika fluida yang kompleks
                dan memahami bagaimana fluida bergerak dan berinteraksi dalam
                berbagai kondisi.
              </p>
              <p>
                Jasa simulasi CFD (Computational Fluid Dynamics) adalah layanan
                yang memanfaatkan teknologi canggih untuk menganalisis dan
                memprediksi perilaku aliran fluida. Dengan menggunakan metode
                numerik dan algoritma komputer, jasa simulasi CFD menawarkan
                model yang akurat tentang bagaimana fluida seperti udara, air,
                atau gas berperilaku ketika berinteraksi dengan permukaan padat.
              </p>
              <p>
                Dalam jasa simulasi CFD, aliran fluida dipecah menjadi
                elemen-elemen kecil yang disebut grid atau mesh. Setiap elemen
                dianalisis menggunakan persamaan matematis yang mendeskripsikan
                perilaku fluida. Jasa simulasi CFD memungkinkan insinyur dan
                ilmuwan untuk memvisualisasikan dinamika fluida yang kompleks
                dan memahami bagaimana fluida bergerak dan berinteraksi dalam
                berbagai kondisi.
              </p>

              {/* --- KONTEN BARU --- */}
              <p>
                Jasa simulasi CFD sangat penting dalam berbagai industri karena
                berbagai alasan:
              </p>

              {/* Ordered List (Daftar Bernomor) */}
              <ol className="list-decimal ml-5 md:ml-6 space-y-5 marker:text-gray-500">
                <li>
                  <strong className="text-[#0F172A] font-semibold">
                    Desain dan Optimasi Produk:
                  </strong>{" "}
                  Dalam industri otomotif dan penerbangan, jasa simulasi CFD
                  digunakan untuk menganalisis aerodinamika kendaraan dan
                  pesawat terbang. Dengan jasa simulasi CFD, desainer dapat
                  mengidentifikasi area-area yang perlu diperbaiki untuk
                  meningkatkan efisiensi bahan bakar dan performa keseluruhan
                  produk.
                </li>
                <li>
                  <strong className="text-[#0F172A] font-semibold">
                    Analisis Kinerja Sistem:
                  </strong>{" "}
                  Jasa simulasi CFD diterapkan dalam industri energi untuk
                  memodelkan sistem pembangkit energi seperti turbin angin dan
                  reaktor nuklir. Melalui jasa simulasi CFD, para insinyur dapat
                  mengevaluasi kinerja sistem dan mengoptimalkan desain untuk
                  efisiensi maksimum dan keamanan operasional.
                </li>
                <li>
                  <strong className="text-[#0F172A] font-semibold">
                    Simulasi Lingkungan:
                  </strong>{" "}
                  Jasa simulasi CFD juga digunakan dalam studi lingkungan untuk
                  analisis penyebaran polusi udara dan pengendalian banjir.
                  Dengan memanfaatkan jasa simulasi CFD, ilmuwan dapat memahami
                  dampak lingkungan dan merancang solusi yang lebih efektif.
                </li>
                <li>
                  <strong className="text-[#0F172A] font-semibold">
                    Penelitian dan Pengembangan:
                  </strong>{" "}
                  Dalam bidang penelitian ilmiah, jasa simulasi CFD memungkinkan
                  peneliti untuk mempelajari fenomena fluida yang sulit
                  diobservasi secara eksperimen. Ini termasuk pemodelan aliran
                  yang kompleks, seperti turbulensi dan interaksi multi-fase,
                  yang memerlukan jasa simulasi CFD untuk memberikan wawasan
                  yang mendalam.
                </li>
              </ol>

              <p>
                Layanan yang termasuk dalam jasa simulasi CFD meliputi pemodelan
                geometris, setup simulasi, analisis hasil, dan penyajian data.
                Dengan menggunakan jasa simulasi CFD, klien dapat membuat
                keputusan berbasis data yang lebih baik, mengurangi biaya
                pengembangan, dan meningkatkan performa produk mereka.
              </p>

              <p>
                Secara keseluruhan, jasa simulasi CFD merupakan alat yang sangat
                berharga dalam mengatasi masalah teknik dan ilmiah yang
                melibatkan aliran fluida. Dengan kemampuannya untuk memberikan
                prediksi yang akurat dan wawasan yang mendalam, jasa simulasi
                CFD terus menjadi komponen krusial dalam inovasi dan
                pengembangan teknologi di berbagai sektor industri.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* --- SECTION PORTFOLIO & INFORMASI TAMBAHAN --- */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          {/* --- GRID KARTU PORTFOLIO --- */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-8 mt-16 mb-24">
            {/* Kartu 1: Maritim */}
            <div className="group">
              <div className="h-full flex flex-col bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100">
                <div className="relative h-40 md:h-44 overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100">
                  <Image
                    src="/images/cfd/maritim.webp"
                    alt="Simulasi Kapal"
                    fill
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                <div className="flex-1 p-4 md:p-5 flex flex-col bg-gradient-to-b from-white to-gray-50">
                  <h3 className="text-base md:text-lg font-bold text-[#274C77] mb-2 leading-tight group-hover:text-[#3B6C8D] transition-colors duration-300">
                    Industri Maritim
                  </h3>
                  <p className="text-gray-600 text-xs md:text-sm mb-3 flex-1 leading-relaxed line-clamp-2">
                    Analisis kebisingan pada desain kapal.
                  </p>
                  <div className="h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent mb-3"></div>
                  <Link
                    href="#"
                    className="inline-flex items-center gap-2 text-[#3B6C8D] hover:text-[#274C77] font-bold text-sm transition-all duration-300 group/link"
                  >
                    <span className="relative">
                      View Report
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#274C77] group-hover/link:w-full transition-all duration-300"></span>
                    </span>
                    <svg
                      className="w-4 h-4 group-hover/link:translate-x-1 transition-transform duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      ></path>
                    </svg>
                  </Link>
                </div>
              </div>
            </div>

            {/* Kartu 2: Dirgantara */}
            <div className="group">
              <div className="h-full flex flex-col bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100">
                <div className="relative h-40 md:h-44 overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100">
                  <Image
                    src="/images/cfd/dirgantara.webp"
                    alt="Simulasi F-16"
                    fill
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                <div className="flex-1 p-4 md:p-5 flex flex-col bg-gradient-to-b from-white to-gray-50">
                  <h3 className="text-base md:text-lg font-bold text-[#274C77] mb-2 leading-tight group-hover:text-[#3B6C8D] transition-colors duration-300">
                    Industri Dirgantara
                  </h3>
                  <p className="text-gray-600 text-xs md:text-sm mb-3 flex-1 leading-relaxed line-clamp-2">
                    Simulasi model aliran fluida pada pesawat F-16
                  </p>
                  <div className="h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent mb-3"></div>
                  <Link
                    href="#"
                    className="inline-flex items-center gap-2 text-[#3B6C8D] hover:text-[#274C77] font-bold text-sm transition-all duration-300 group/link"
                  >
                    <span className="relative">
                      View Report
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#274C77] group-hover/link:w-full transition-all duration-300"></span>
                    </span>
                    <svg
                      className="w-4 h-4 group-hover/link:translate-x-1 transition-transform duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      ></path>
                    </svg>
                  </Link>
                </div>
              </div>
            </div>

            {/* Kartu 3: Energi */}
            <div className="group">
              <div className="h-full flex flex-col bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100">
                <div className="relative h-40 md:h-44 overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100">
                  <Image
                    src="/images/cfd/industri.webp"
                    alt="Simulasi Tangki"
                    fill
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                <div className="flex-1 p-4 md:p-5 flex flex-col bg-gradient-to-b from-white to-gray-50">
                  <h3 className="text-base md:text-lg font-bold text-[#274C77] mb-2 leading-tight group-hover:text-[#3B6C8D] transition-colors duration-300">
                    Industri Energi
                  </h3>
                  <p className="text-gray-600 text-xs md:text-sm mb-3 flex-1 leading-relaxed line-clamp-2">
                    Analisis performa water tank cooling storage.
                  </p>
                  <div className="h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent mb-3"></div>
                  <Link
                    href="#"
                    className="inline-flex items-center gap-2 text-[#3B6C8D] hover:text-[#274C77] font-bold text-sm transition-all duration-300 group/link"
                  >
                    <span className="relative">
                      View Report
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#274C77] group-hover/link:w-full transition-all duration-300"></span>
                    </span>
                    <svg
                      className="w-4 h-4 group-hover/link:translate-x-1 transition-transform duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      ></path>
                    </svg>
                  </Link>
                </div>
              </div>
            </div>

            {/* Kartu 4: Kimia */}
            <div className="group">
              <div className="h-full flex flex-col bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100">
                <div className="relative h-40 md:h-44 overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100">
                  <Image
                    src="/images/cfd/kimia.webp"
                    alt="Simulasi Kimia"
                    fill
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                <div className="flex-1 p-4 md:p-5 flex flex-col bg-gradient-to-b from-white to-gray-50">
                  <h3 className="text-base md:text-lg font-bold text-[#274C77] mb-2 leading-tight group-hover:text-[#3B6C8D] transition-colors duration-300">
                    Industri Kimia
                  </h3>
                  <p className="text-gray-600 text-xs md:text-sm mb-3 flex-1 leading-relaxed line-clamp-2">
                    Analisis Pemodelan pencampuran lemak
                  </p>
                  <div className="h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent mb-3"></div>
                  <Link
                    href="#"
                    className="inline-flex items-center gap-2 text-[#3B6C8D] hover:text-[#274C77] font-bold text-sm transition-all duration-300 group/link"
                  >
                    <span className="relative">
                      View Report
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#274C77] group-hover/link:w-full transition-all duration-300"></span>
                    </span>
                    <svg
                      className="w-4 h-4 group-hover/link:translate-x-1 transition-transform duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      ></path>
                    </svg>
                  </Link>
                </div>
              </div>
            </div>

            {/* Kartu 5: Konstruksi */}
            <div className="group">
              <div className="h-full flex flex-col bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100">
                <div className="relative h-40 md:h-44 overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100">
                  <Image
                    src="/images/cfd/konstruksi.webp"
                    alt="Simulasi Konstruksi"
                    fill
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                <div className="flex-1 p-4 md:p-5 flex flex-col bg-gradient-to-b from-white to-gray-50">
                  <h3 className="text-base md:text-lg font-bold text-[#274C77] mb-2 leading-tight group-hover:text-[#3B6C8D] transition-colors duration-300">
                    Industri Konstruksi
                  </h3>
                  <p className="text-gray-600 text-xs md:text-sm mb-3 flex-1 leading-relaxed line-clamp-2">
                    Analisis aliran udara pada tata letak kota
                  </p>
                  <div className="h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent mb-3"></div>
                  <Link
                    href="#"
                    className="inline-flex items-center gap-2 text-[#3B6C8D] hover:text-[#274C77] font-bold text-sm transition-all duration-300 group/link"
                  >
                    <span className="relative">
                      View Report
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#274C77] group-hover/link:w-full transition-all duration-300"></span>
                    </span>
                    <svg
                      className="w-4 h-4 group-hover/link:translate-x-1 transition-transform duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      ></path>
                    </svg>
                  </Link>
                </div>
              </div>
            </div>

            {/* Kartu 6: Lingkungan */}
            <div className="group">
              <div className="h-full flex flex-col bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100">
                <div className="relative h-40 md:h-44 overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100">
                  <Image
                    src="/images/cfd/lingkungan.webp"
                    alt="Simulasi Lingkungan"
                    fill
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                <div className="flex-1 p-4 md:p-5 flex flex-col bg-gradient-to-b from-white to-gray-50">
                  <h3 className="text-base md:text-lg font-bold text-[#274C77] mb-2 leading-tight group-hover:text-[#3B6C8D] transition-colors duration-300">
                    Industri Lingkungan
                  </h3>
                  <p className="text-gray-600 text-xs md:text-sm mb-3 flex-1 leading-relaxed line-clamp-2">
                    Pemodelan pipa buangan limbah B3
                  </p>
                  <div className="h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent mb-3"></div>
                  <Link
                    href="#"
                    className="inline-flex items-center gap-2 text-[#3B6C8D] hover:text-[#274C77] font-bold text-sm transition-all duration-300 group/link"
                  >
                    <span className="relative">
                      View Report
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#274C77] group-hover/link:w-full transition-all duration-300"></span>
                    </span>
                    <svg
                      className="w-4 h-4 group-hover/link:translate-x-1 transition-transform duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      ></path>
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* --- BUKTI SOSIAL & INFOGRAFIS (Sesuai Referensi Inspect Element Terakhir) --- */}
          <div className="flex flex-col md:flex-row items-stretch gap-6 mt-12 md:mt-14 mb-20">
            {/* Box Kiri (Lebar 2/3) - Menghapus w-full h-[800px] dan flex-col justify-center yang berlebihan */}
            <div className="md:w-2/3 p-6 bg-blue-50 rounded-lg">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 h-full">
                {/* Teks Penjelasan */}
                <div className="max-w-2xl">
                  <p className="text-slate-900 font-bold mb-1 text-lg">
                    Kami telah menghandle lebih dari 100 proyek
                  </p>
                  <p className="text-slate-700">
                    Selengkapnya silakan akses di link berikut ini untuk daftar
                    proyek yang pernah kita kerjakan.
                  </p>
                </div>

                {/* Tombol Link PDF */}
                <a
                  href="https://infistream.id/wp-content/uploads/2024/07/Infimech-2024-Google-Spreadsheet.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 font-semibold underline inline-flex items-center gap-2 whitespace-nowrap transition-colors"
                  aria-label="Lihat daftar proyek Infimech (PDF)"
                  title="Lihat daftar proyek (PDF)"
                >
                  <span>Project&nbsp;List</span>
                  <span className="text-slate-500 text-sm">(PDF)</span>
                </a>
              </div>
            </div>

            {/* Box Kanan (Lebar 1/3) */}
            <div className="md:w-1/3">
              {/* Karena di Inspect Element tertulis class="w-full h-full object-cover rounded-lg shadow-md", 
                  dan kita menggunakan items-stretch di parent, kita harus membungkus Next/Image 
                  dalam div relative h-full agar bisa melakukan cover dengan sempurna tanpa terdistorsi */}
              <div className="relative w-full h-full min-h-[350px] min-w-[350px]">
                <Image
                  src="/images/infistream.webp"
                  alt="Infistream"
                  fill
                  className="object-cover rounded-lg shadow-md"
                />
              </div>
            </div>
          </div>

          {/* --- INFORMASI TAMBAHAN & EDUKASI LEGALITAS --- */}
          <div className="max-w-4xl">
            <h2 className="text-3xl font-bold text-[#0F172A] mb-6 uppercase">
              INFORMASI TAMBAHAN
            </h2>

            <div className="space-y-6 text-gray-700 text-base md:text-[17px] leading-relaxed mb-12">
              <p>
                Infistream Indonesia adalah bagian dari Infimech Technology (PT.
                Infimech Harmoni Teknologi) telah menggunakan software yang
                telah berlisensi di bawah GNU Public Licence. Langkah ini
                merupakan cara terbaik yang kami berikan kepada Anda dari
                bahayanya software dan jasa simulasi serupa yang banyak
                menggunakan software CRACK (B A J A K A N).
              </p>
              <p>
                Selengkapnya terkait lisensi kami bisa cek di link di bawah ini:
              </p>
              <p>
                <a
                  href="https://www.gnu.org/licenses/gpl-3.0.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline font-semibold underline-offset-4"
                >
                  GNU LV 3 Public License
                </a>
              </p>
            </div>

            <h2 className="text-3xl font-bold text-[#0F172A] mb-6 uppercase">
              RESIKO SOFTWARE BAJAKAN
            </h2>

            <p className="text-gray-700 text-base md:text-[17px] leading-relaxed">
              Beberapa resiko menggunakan Software Bajakan selain pidana berupa
              denda dengan nominal mulai 15000 USD – 150000 USD (Rp
              150.000.000,00 – Rp 2.500.000.000,00), juga keamanan data Anda dan
              privasi atau kerahasiaan data yang Anda kerjakan.
            </p>
          </div>
        </div>
      </section>

      {/* --- FOOTER GLOBAL DIMASUKKAN DI SINI --- */}
      <Footer />

      {/* --- ELEMEN MELAYANG --- */}
      <Chatbot />

      <div className="fixed bottom-6 right-6 z-[60]">
        <a
          href="https://wa.me/6281333546332"
          target="_blank"
          rel="noopener noreferrer"
          className="block p-0 rounded-md shadow-lg overflow-hidden hover:scale-110 transition-transform duration-300"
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
