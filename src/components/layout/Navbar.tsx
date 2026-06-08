"use client";
import { useState } from "react";
import Image from "next/image";
import { HiMenu } from "react-icons/hi";
import Sidebar from "./Sidebar";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="absolute top-0 w-full z-40 p-6 flex justify-between items-center bg-transparent">
        {/* Logo */}
        <div className="relative w-40 h-12">
          <Image src="/images/logo-white.png" alt="Infimech Logo" fill className="object-contain" />
        </div>

        {/* Hamburger Button */}
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-white p-2 rounded-md shadow-md z-50 fixed right-6 top-6"
        >
          <HiMenu className="text-2xl text-brand-navy" />
        </button>
      </nav>

      {/* Sidebar Component */}
      <Sidebar isOpen={isOpen} close={() => setIsOpen(false)} />
    </>
  );
}