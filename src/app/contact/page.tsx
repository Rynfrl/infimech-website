import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Chatbot from "@/components/ui/Chatbot";
import {
  HiOutlineLocationMarker,
  HiOutlinePhone,
  HiOutlineMail,
  HiOutlineDeviceMobile,
} from "react-icons/hi";

export default function Contact() {
  return (
    <main className="relative min-h-screen flex flex-col bg-white">
      {/* Navbar (Jika Navbar-mu menggunakan absolute, beri padding-top pada konten di bawahnya) */}
      <Navbar />

      {/* --- KONTEN UTAMA --- */}
      <div className="flex-grow relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
        {/* Background Watermark Kiri */}
        <div className="absolute -left-32 md:-left-16 top-1/2 w-[400px] md:w-[600px] h-[400px] md:h-[600px] -translate-y-1/2 opacity-10 pointer-events-none z-0">
          <Image
            src="/images/logo-white.png" // Sesuaikan dengan gambar watermark segitigamu
            alt="Watermark"
            fill
            className="object-contain"
          />
        </div>

        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          {/* Judul Halaman */}
          <h1 className="text-4xl md:text-5xl font-bold text-[#36718E] text-center mb-16 md:mb-24">
            Contact Us
          </h1>

          {/* Grid Layout: 1 kolom di HP, 2 kolom di PC */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center">
            {/* --- KOLOM KIRI: Logo & Alamat --- */}
            <div>
              {/* Logo Infimech */}
              <div className="relative w-56 h-16 md:w-72 md:h-20 mb-10">
                <Image
                  src="/images/logo4.webp" // Ganti dengan logo Infimech-mu
                  alt="Infimech Logo"
                  fill
                  className="object-contain object-left"
                />
              </div>

              {/* Daftar Alamat */}
              <div className="space-y-8">
                {/* Jakarta */}
                <a
                  href="https://www.google.com/maps/search/Sovereign+Plaza+Tower,+Jakarta"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 group cursor-pointer"
                >
                  <HiOutlineLocationMarker className="text-2xl text-[#36718E] mt-1 shrink-0" />
                  <div>
                    <h4 className="text-lg font-bold text-[#36718E] group-hover:underline">
                      Jakarta Office
                    </h4>
                    <p className="text-gray-600 mt-1 leading-relaxed text-[15px] group-hover:underline">
                      Sovereign Plaza Tower, Jl. TB Simatupang No.36 12th Floor,
                      West Cilandak, Cilandak, South Jakarta City, Jakarta 12430
                    </p>
                  </div>
                </a>

                {/* Yogyakarta */}
                <a
                  href="https://www.google.com/maps/search/Jl.+Kaliurang+KM+4.5+gg.+Siti+Sonya,+Sleman"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 group cursor-pointer"
                >
                  <HiOutlineLocationMarker className="text-2xl text-[#36718E] mt-1 shrink-0" />
                  <div>
                    <h4 className="text-lg font-bold text-[#36718E] group-hover:underline">
                      Yogyakarta Office
                    </h4>
                    <p className="text-gray-600 mt-1 leading-relaxed text-[15px] group-hover:underline">
                      Jl. Kaliurang km 4, Gg. Siti Sonya No.10 B 5, Pogung
                      Kidul, Sinduadi, Kec. Mlati, Kabupaten Sleman, Daerah
                      Istimewa Yogyakarta 55281
                    </p>
                  </div>
                </a>

                {/* Malang */}
                <a
                  href="https://www.google.com/maps/search/Jl.+Mayang+08,+Kota+Malang"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 group cursor-pointer"
                >
                  <HiOutlineLocationMarker className="text-2xl text-[#36718E] mt-1 shrink-0" />
                  <div>
                    <h4 className="text-lg font-bold text-[#36718E] group-hover:underline">
                      Malang Office
                    </h4>
                    <p className="text-gray-600 mt-1 leading-relaxed text-[15px] group-hover:underline">
                      Jl. Mayang No.08, Bunulrejo, Kec. Blimbing, Kota Malang,
                      Jawa Timur 65123
                    </p>
                  </div>
                </a>
              </div>
            </div>

            {/* --- KOLOM KANAN: Kontak Telepon & Email --- */}
            {/* Menggunakan lg:pl-20 agar memberi jarak ekstra ke tengah di layar besar */}
            <div className="lg:pl-20 space-y-8 flex flex-col justify-center h-full">
              {/* Nomor Handphone / WhatsApp */}
              <a
                href="https://wa.me/6281333546332"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-6 group cursor-pointer"
              >
                <HiOutlineDeviceMobile className="text-2xl text-[#36718E] shrink-0" />
                <span className="text-gray-600 text-[15px] group-hover:underline group-hover:text-[#36718E] transition-colors">
                  +62 8133 3546 332
                </span>
              </a>

              {/* Nomor Telepon / Fax */}
              <a
                href="tel:0217538506"
                className="flex items-center gap-6 group cursor-pointer"
              >
                <HiOutlinePhone className="text-2xl text-[#36718E] shrink-0" />
                <span className="text-gray-600 text-[15px] group-hover:underline group-hover:text-[#36718E] transition-colors">
                  021 7538506
                </span>
              </a>

              {/* Email */}
              <a
                href="mailto:info@infimech.tech"
                className="flex items-center gap-6 group cursor-pointer"
              >
                <HiOutlineMail className="text-2xl text-[#36718E] shrink-0" />
                <span className="text-gray-600 text-[15px] group-hover:underline group-hover:text-[#36718E] transition-colors">
                  info@infimech.tech
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* --- FOOTER GLOBAL --- */}
      <Footer />

      {/* --- ELEMEN MELAYANG --- */}
      <Chatbot />

      <div className="fixed bottom-6 right-6 z-[60]">
        <a
          href="https://wa.me/6281333546332?text=Halo%20PT%20Infimech,%20saya%20ingin%20bertanya%20tentang%20layanan%20Anda."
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
