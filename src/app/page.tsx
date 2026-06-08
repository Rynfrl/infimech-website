import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Values from "@/components/sections/Values";
import Services from "@/components/sections/Services";
import IndustryCategory from "@/components/sections/IndustryCategory";
import Clients from "@/components/sections/Clients";
import KeyExperiences from "@/components/sections/KeyExperiences";
// 1. Import Footer
import Footer from "@/components/layout/Footer";
import Chatbot from "@/components/ui/Chatbot";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Values />
      <Services />
      <IndustryCategory />
      <Clients />
      <KeyExperiences />

      {/* 2. Render Footer di sini, tepat sebelum elemen mengambang */}
      <Footer />

      {/* Floating Action Buttons */}
      <Chatbot />

      <div className="fixed bottom-6 right-6 z-[60]">
        <a
          href="https://wa.me/6281234567890..."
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
