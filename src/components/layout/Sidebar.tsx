"use client";
import { HiX } from "react-icons/hi";
// 1. Import komponen Link
import Link from "next/link";

interface SidebarProps {
  isOpen: boolean;
  close: () => void;
}

export default function Sidebar({ isOpen, close }: SidebarProps) {
  // 2. Ubah array menjadi kumpulan object (label dan href)
  const menuItems = [
    { label: "Home", href: "/" },
    { label: "Contact Us", href: "/contact" },
    { label: "Our Services", href: "/servis" }, // Mengarah ke ID section di halaman Home
    { label: "Our Specialities", href: "/specialities" },
    { label: "Our Experiences", href: "/experiences" }, // Mengarah ke ID section
    { label: "Simulasi CFD", href: "/jasa-simulasi-cfd" },
    { label: "Simulasi FEM", href: "#" },
  ];

  return (
    <>
      {/* OVERLAY / BACKDROP */}
      <div
        onClick={close}
        className={`fixed inset-0 bg-black/20 backdrop-blur-sm z-[45] transition-all duration-300 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      />

      {/* SIDEBAR PANEL */}
      <div
        className={`fixed inset-y-0 right-0 w-80 bg-brand-light shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        } rounded-l-[40px]`}
      >
        <div className="p-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Menu</h2>
            <button
              onClick={close}
              className="p-1 border border-black rounded-md bg-transparent hover:bg-gray-100 transition-colors"
            >
              <HiX className="text-2xl text-black" />
            </button>
          </div>

          <ul className="space-y-4">
            {menuItems.map((item, idx) => (
              <li key={idx}>
                {/* 3. Gunakan <Link> dan panggil onClick={close} agar sidebar tertutup saat diklik */}
                <Link
                  href={item.href}
                  onClick={close}
                  className="block px-6 py-4 bg-white rounded-2xl text-gray-800 hover:text-brand-blue font-medium transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
