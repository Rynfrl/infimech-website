import Image from "next/image";
import Link from "next/link";
// Import ikon lokasi dari React Icons
import { HiLocationMarker } from "react-icons/hi";

export default function Footer() {
  return (
    // Background Footer (Biru/Ungu sangat muda)
    <footer className="bg-[#EDF2FF] pt-20 lg:pt-24">
      <div className="container mx-auto px-6 max-w-7xl pb-16">
        {/* Grid Utama Footer: 1 kolom di HP, 12 kolom di Desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* --- KOLOM 1: Logo & Alamat (Mengambil 6 dari 12 porsi grid) --- */}
          <div className="lg:col-span-6">
            {/* Logo */}
            <div className="relative w-48 h-16 md:w-64 md:h-20 mb-6">
              <Image
                src="/images/logo4.webp" // Sesuaikan dengan path logo utama Infimech
                alt="Infimech Logo"
                fill
                className="object-contain object-left"
              />
            </div>

            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
              PT Infimech Harmoni Teknologi
            </h2>

            {/* List Alamat Kantor */}
            <div className="space-y-6">
              {/* Jakarta - Menggunakan Link Google Maps */}
              <a
                href="https://www.google.com/maps/search/Sovereign+Plaza+Tower,+Jl.+TB+Simatupang+No.36+12th+Floor,+South+Jakarta+City,+Jakarta+12430"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 group cursor-pointer"
              >
                <HiLocationMarker className="text-2xl text-gray-900 mt-1 shrink-0 group-hover:text-red-500 transition-colors" />
                <div>
                  <h4 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    Jakarta Office
                  </h4>
                  <p className="text-gray-600 mt-1 leading-relaxed text-[15px]">
                    Sovereign Plaza Tower, Jl. TB Simatupang No.36 12th Floor,
                    South Jakarta City, Jakarta 12430
                  </p>
                </div>
              </a>

              {/* Yogyakarta - Menggunakan Link Google Maps */}
              <a
                href="https://www.google.com/maps/search/Jl.+Kaliurang+KM+4.5+gg.+Siti+Sonya,+Sleman,+Yogyakarta+55281"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 group cursor-pointer"
              >
                <HiLocationMarker className="text-2xl text-gray-900 mt-1 shrink-0 group-hover:text-red-500 transition-colors" />
                <div>
                  <h4 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    Yogyakarta Office
                  </h4>
                  <p className="text-gray-600 mt-1 leading-relaxed text-[15px]">
                    Jl. Kaliurang KM 4.5 gg. Siti Sonya, Sleman, Yogyakarta
                    55281
                  </p>
                </div>
              </a>

              {/* Malang - Menggunakan Link Google Maps */}
              <a
                href="https://www.google.com/maps/search/Jl.+Mayang+08,+Kota+Malang,+Jawa+Timur+65123"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 group cursor-pointer"
              >
                <HiLocationMarker className="text-2xl text-gray-900 mt-1 shrink-0 group-hover:text-red-500 transition-colors" />
                <div>
                  <h4 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    Malang Office
                  </h4>
                  <p className="text-gray-600 mt-1 leading-relaxed text-[15px]">
                    Jl. Mayang 08, Kota Malang, Jawa Timur 65123
                  </p>
                </div>
              </a>
            </div>
          </div>

          {/* --- KOLOM 2: About Company (Mengambil 3 dari 12 porsi grid) --- */}
          <div className="lg:col-span-3 lg:pl-8 mt-4 lg:mt-0">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">
              About Company
            </h3>
            <ul className="space-y-4">
              <li>
                <Link
                  href="#"
                  className="text-gray-600 hover:text-[#2563EB] transition-colors text-[15px]"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* --- KOLOM 3: Our Services (Mengambil 3 dari 12 porsi grid) --- */}
          <div className="lg:col-span-3 mt-4 lg:mt-0">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">
              Our Services
            </h3>
            <ul className="space-y-4">
              <li>
                <Link
                  href="#"
                  className="text-gray-600 hover:text-[#2563EB] transition-colors text-[15px]"
                >
                  Regular Engineering Service
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-gray-600 hover:text-[#2563EB] transition-colors text-[15px]"
                >
                  Advanced Engineering Service
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-gray-600 hover:text-[#2563EB] transition-colors text-[15px]"
                >
                  Other Services
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* --- BAR BAWAH: Copyright --- */}
      <div className="bg-[#2563EB] py-4 text-center">
        <p className="text-white text-sm font-medium tracking-wide">
          © Hak Cipta INFIMECH.type
        </p>
      </div>
    </footer>
  );
}
