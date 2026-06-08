"use client";
import { useState, useRef, useEffect } from "react";
import { HiX } from "react-icons/hi";
import { FaRobot } from "react-icons/fa";
import { BiArrowBack } from "react-icons/bi";
import { IoSend } from "react-icons/io5";

// Mendefinisikan tipe data untuk satu pesan
interface Message {
  id: number;
  text: string;
  sender: "bot" | "user";
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");

  // State untuk menyimpan daftar percakapan
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Halo! Saya asisten virtual Infimech. \nAda yang bisa saya bantu terkait layanan engineering kami?",
      sender: "bot",
    },
  ]);

  // Ref untuk fitur auto-scroll
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Fungsi untuk otomatis scroll ke pesan paling bawah
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Trigger scroll setiap kali ada pesan baru atau chat dibuka
  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  // Fungsi untuk menangani pengiriman pesan
  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault(); // Mencegah reload halaman jika pakai form
    if (!inputValue.trim()) return; // Jangan kirim jika input kosong

    // 1. Tambahkan pesan user ke daftar percakapan
    const newUserMsg: Message = {
      id: Date.now(),
      text: inputValue,
      sender: "user",
    };
    setMessages((prev) => [...prev, newUserMsg]);
    setInputValue(""); // Kosongkan kolom input

    // 2. Simulasi balasan dari Bot (Delay 1 detik agar terlihat natural)
    setTimeout(() => {
      // Panggil fungsi logika di sini
      const dynamicReplyText = generateBotResponse(inputValue);

      const botReply: Message = {
        id: Date.now() + 1,
        text: dynamicReplyText, // Gunakan teks dinamis
        sender: "bot",
      };
      setMessages((prev) => [...prev, botReply]);
    }, 1000);
  };

  const generateBotResponse = (userInput: string) => {
    const text = userInput.toLowerCase();

    if (
      text.includes("halo") ||
      text.includes("hai") ||
      text.includes("pagi") ||
      text.includes("siang")
    ) {
      return "Halo! Ada yang bisa kami bantu terkait layanan engineering Infimech?";
    } else if (
      text.includes("layanan") ||
      text.includes("jasa") ||
      text.includes("service")
    ) {
      return "Kami menyediakan berbagai layanan engineering, termasuk Simulasi CFD (Computational Fluid Dynamics), Simulasi FEM, dan desain perpipaan. Ada yang spesifik ingin Anda ketahui?";
    } else if (text.includes("cfd")) {
      return "Layanan Simulasi CFD kami membantu menganalisis aliran fluida dan perpindahan panas untuk optimasi desain Anda. Ingin menjadwalkan konsultasi terkait ini?";
    } else if (
      text.includes("harga") ||
      text.includes("biaya") ||
      text.includes("pricelist")
    ) {
      return "Biaya layanan kami sangat bergantung pada kompleksitas dan skala proyek. Agar lebih akurat, tim engineer kami perlu mengetahui detail proyek Anda. Silakan hubungi kami via WhatsApp ya!";
    } else if (
      text.includes("lokasi") ||
      text.includes("kantor") ||
      text.includes("alamat")
    ) {
      return "Kantor utama kami berada di Jakarta (Sovereign Plaza), dan kami juga memiliki representatif di Yogyakarta dan Malang.";
    } else {
      return "Maaf, saya belum sepenuhnya mengerti pertanyaan Anda. Anda bisa bertanya seputar layanan, lokasi, atau silakan klik tombol WhatsApp untuk langsung terhubung dengan tim kami.";
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-50">
      {isOpen && (
        <div className="absolute bottom-20 left-0 w-[340px] bg-white rounded-[24px] shadow-2xl border border-gray-100 overflow-hidden flex flex-col origin-bottom-left animate-in fade-in zoom-in duration-200">
          {/* Header */}
          <div className="p-4 flex items-center gap-4 border-b border-gray-100 bg-white shadow-sm z-10">
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-500 hover:text-gray-800 transition-colors"
            >
              <BiArrowBack className="text-xl" />
            </button>
            <div className="w-10 h-10 bg-brand-navy rounded-full flex items-center justify-center text-white shrink-0">
              <FaRobot className="text-xl" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-sm leading-tight">
                Infimech Support
              </h3>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                <span className="text-xs text-green-500 font-medium">
                  Online
                </span>
              </div>
            </div>
          </div>

          {/* Chat Body (Tempat Pesan Ditampilkan) */}
          <div className="h-[320px] bg-gray-50/50 p-5 overflow-y-auto flex flex-col gap-4 no-scrollbar">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] p-3 text-sm leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-brand-blue text-white rounded-2xl rounded-tr-sm shadow-sm"
                      : "bg-white border border-gray-100 shadow-sm text-gray-700 rounded-2xl rounded-tl-sm"
                  }`}
                  style={{ whiteSpace: "pre-line" }} // Agar \n bisa menjadi enter (baris baru)
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {/* Div kosong ini bertindak sebagai jangkar untuk auto-scroll */}
            <div ref={messagesEndRef} />
          </div>

          {/* Chat Footer / Input Area */}
          <form
            onSubmit={handleSendMessage}
            className="p-4 bg-white flex items-center gap-3 border-t border-gray-100"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Tulis pesan..."
              className="flex-1 bg-gray-50 border border-gray-200 rounded-full px-4 py-2.5 text-sm focus:outline-none focus:bg-white focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
            />
            <button
              type="submit"
              disabled={!inputValue.trim()}
              className="text-brand-navy hover:text-brand-blue disabled:text-gray-300 disabled:hover:text-gray-300 transition-colors"
            >
              <IoSend className="text-2xl" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-brand-navy rounded-full shadow-lg flex items-center justify-center text-white hover:scale-105 transition-transform duration-300"
      >
        {isOpen ? (
          <HiX className="text-2xl" />
        ) : (
          <FaRobot className="text-2xl" />
        )}
      </button>
    </div>
  );
}
