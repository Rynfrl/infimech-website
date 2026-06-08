import Image from "next/image";
// 1. Import komponen Link dari Next.js
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.png" // Ganti dengan gambar rig
          alt="Offshore Rig"
          fill
          className="object-cover"
          priority
        />
        {/* Gradient Overlay dari biru gelap ke transparan */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/90 via-brand-navy/60 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10 w-full max-w-7xl">
        <div className="max-w-2xl text-white">
          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
            Engineering Solutions <br /> with Digital Transformation
          </h1>
          <div className="flex flex-wrap gap-4 mt-8">
            {/* 2. Ubah tag <button> menjadi <Link> dan tambahkan href="/contact" */}
            <Link
              href="/contact"
              className="bg-white text-brand-blue px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition inline-block text-center"
            >
              Contact Us &gt;
            </Link>
            <Link
              href="/jasa-simulasi-cfd"
              className="border border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white/10 transition"
            >
              Jasa Simulasi CFD &gt;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
