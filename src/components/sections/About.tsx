import Image from "next/image";
// 1. Pastikan Link sudah di-import
import Link from "next/link";

export default function About() {
  return (
    // Section Container dengan padding atas bawah
    <section className="py-20 lg:py-28 bg-white" id="about">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Grid Utama: 1 kolom di mobile, 2 kolom di layar besar */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* --- KOLOM KIRI: Bento Grid Images --- */}
          <div className="grid grid-cols-2 gap-4">
            {/* Gambar Kiri Atas */}
            <div className="relative h-48 md:h-56 rounded-2xl overflow-hidden shadow-sm">
              <Image
                src="/images/meeting.webp" // Sesuaikan dengan nama file gambarmu
                alt="Infimech Meeting"
                fill
                className="object-cover"
              />
            </div>
            {/* Gambar Kanan Atas */}
            <div className="relative h-48 md:h-56 rounded-2xl overflow-hidden shadow-sm">
              <Image
                src="/images/meeting1.webp"
                alt="Infimech Presentation"
                fill
                className="object-cover"
              />
            </div>
            {/* Gambar Bawah (Memanjang / span 2 kolom) */}
            <div className="relative h-56 md:h-72 col-span-2 rounded-2xl overflow-hidden shadow-sm">
              <Image
                src="/images/meeting2.webp"
                alt="Infimech Teamwork"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* --- KOLOM KANAN: Text & Stats --- */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#36718E] mb-6">
              ABOUT COMPANY
            </h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              PT Infimech Harmoni Teknologi is an Indonesian startup providing
              engineering consultancy, simulation, and training services.
            </p>
            <p className="text-gray-700 mb-10 leading-relaxed">
              We help industries optimize design, improve performance, and solve
              complex engineering problems using digital tools.
            </p>

            {/* Grid Statistik (3 Kolom) */}
            <div className="grid grid-cols-3 gap-6 mb-10">
              <div>
                <p className="text-sm text-[#588DAA] mb-1 font-medium">
                  Project Done
                </p>
                <h3 className="text-4xl md:text-5xl font-bold text-[#36718E]">
                  150+
                </h3>
              </div>
              <div>
                <p className="text-sm text-[#588DAA] mb-1 font-medium">
                  Clients
                </p>
                <h3 className="text-4xl md:text-5xl font-bold text-[#36718E]">
                  50+
                </h3>
              </div>
              <div>
                <p className="text-sm text-[#588DAA] mb-1 font-medium">
                  Partners
                </p>
                <h3 className="text-4xl md:text-5xl font-bold text-[#36718E]">
                  10+
                </h3>
              </div>
            </div>

            {/* Tombol Action (DIMODIFIKASI MENJADI LINK) */}
            {/* 2 & 3. Ganti button menjadi Link dan tambahkan href */}
            <Link
              href="/experiences"
              className="bg-[#467B98] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#2F5E75] transition-colors shadow-md inline-flex items-center gap-2 w-max"
            >
              What We Do <span className="text-sm">›</span>
            </Link>
          </div>
        </div>

        {/* --- Judul Section Selanjutnya (OUR VALUE) --- */}
        <div className="mt-24 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-[#36718E]">
            OUR VALUE
          </h2>
        </div>
      </div>
    </section>
  );
}
