import Image from "next/image";

export default function Values() {
  return (
    // Section Container dengan padding bawah, dan relative untuk background ornamen (jika ada)
    <section
      className="pb-20 lg:pb-28 bg-white relative overflow-hidden"
      id="values"
    >
      {/* Container Konten Utama */}
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        {/* Grid 2 Kolom untuk Vision & Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* --- KOLOM KIRI: Our Vision --- */}
          <div>
            {/* Wrapper Gambar */}
            <div className="relative h-64 md:h-[280px] w-full rounded-[24px] overflow-hidden mb-8 shadow-sm">
              <Image
                src="/images/meeting4.webp"
                alt="Infimech Vision"
                fill
                className="object-cover"
              />
            </div>
            {/* Konten Teks */}
            <h3 className="text-3xl font-bold text-[#36718E] mb-4">
              Our Vision
            </h3>
            <p className="text-gray-600 leading-relaxed">
              As an Indonesian engineering company with a global presence and
              advanced engineering services, committed to becoming a world-class
              company.
            </p>
          </div>

          {/* --- KOLOM KANAN: Our Mission --- */}
          <div>
            {/* Wrapper Gambar */}
            <div className="relative h-64 md:h-[280px] w-full rounded-[24px] overflow-hidden mb-8 shadow-sm">
              <Image
                src="/images/meeting3.webp"
                alt="Infimech Mission"
                fill
                className="object-cover object-top" // object-top agar fokus gambar lebih ke atas (jika butuh disesuaikan)
              />
            </div>
            {/* Konten Teks */}
            <h3 className="text-3xl font-bold text-[#36718E] mb-4">
              Our Mission
            </h3>
            <p className="text-gray-600 leading-relaxed">
              We are dedicated to delivering world-class, value-driven
              engineering services tailored to the evolving needs of clients in
              construction, oil and gas, power generation, and petrochemical
              sectors. By integrating innovative technologies—from traditional
              engineering solutions to high-end computational tools like CFD and
              FEA—we aim to elevate project outcomes, ensuring greater safety,
              reliability, and efficiency.
            </p>
          </div>
        </div>

        {/* --- Judul Section Selanjutnya (OUR SERVICES) --- */}
        <div className="mt-32 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-[#36718E]">
            OUR SERVICES
          </h2>
        </div>
      </div>
    </section>
  );
}
