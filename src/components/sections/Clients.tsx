import Image from "next/image";

// 1. Buat Array Data Client
// Tambahkan nama file logo kamu di sini sebanyak yang kamu butuhkan
const clientLogos = [
  { id: 1, name: "ARUP", src: "/images/clients/arup.webp" },
  { id: 2, name: "BRIN", src: "/images/clients/brin.webp" },
  { id: 3, name: "Cameron", src: "/images/clients/cameron.webp" },
  { id: 4, name: "Casale", src: "/images/clients/casale.webp" },
  { id: 5, name: "CBA Energy", src: "/images/clients/cba-energy.webp" },
  { id: 6, name: "Chandra Asri", src: "/images/clients/chandra-asri.webp" },
  { id: 7, name: "Chevron", src: "/images/clients/chevron.webp" },
  {
    id: 8,
    name: "Kementerian Perindustrian",
    src: "/images/clients/kemenperin.webp",
  },
  { id: 9, name: "Pertamina", src: "/images/clients/pertamina.webp" },
  { id: 10, name: "PLN", src: "/images/clients/pln.webp" },
  { id: 11, name: "WIKA", src: "/images/clients/wijaya-karya.webp" },
  { id: 12, name: "ITB", src: "/images/clients/itb.webp" },
  // Lanjutkan hingga semua 30+ logo masuk ke array ini...
];

export default function Clients() {
  return (
    <section className="py-20 lg:py-28 bg-white" id="clients">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Header Section */}
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-4xl md:text-5xl font-bold text-[#36718E] mb-6">
            OUR CLIENTS
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Trusted by a diverse range of energy, petrochemical, and power
            sector partners for precision-engineered metering and process
            solutions.
          </p>
        </div>

        {/* Grid Logo Client */}
        {/* 2 kolom di HP, 4 kolom di Tablet, 6 Kolom di Laptop/Desktop */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-x-8 gap-y-12 md:gap-y-16 items-center justify-items-center">
          {clientLogos.map((client) => (
            <div
              key={client.id}
              className="relative w-32 h-16 md:w-36 md:h-20 lg:w-40 lg:h-24 flex items-center justify-center group"
            >
              <Image
                src={client.src}
                alt={client.name}
                fill
                // object-contain memastikan logo tidak terpotong (menyesuaikan batas wrapper)
                // grayscale mengubahnya jadi abu-abu. group-hover:grayscale-0 memunculkan warna aslinya saat di-hover!
                className="object-contain grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
