"use client";

import { Smartphone, ShieldCheck, Layers } from "lucide-react";

const keunggulan = [
  {
    number: "01",
    title: "Praktis di WhatsApp, Tanpa Instal Aplikasi",
    description:
      "Berjalan langsung di aplikasi WhatsApp yang sudah dipakai petani setiap hari. Tidak membebani memori HP dan tidak perlu mempelajari navigasi aplikasi baru.",
    icon: Smartphone,
  },
  {
    number: "02",
    title: "Tervalidasi Pakar & Dilengkapi Guardrail",
    description:
      "Langkah penanganan disusun bersama Penyuluh Pertanian Lapangan (PPL). Sistem otomatis menolak menganalisis foto di luar cabai dan padi untuk mencegah salah dosis.",
    icon: ShieldCheck,
  },
  {
    number: "03",
    title: "Ekosistem Lengkap dalam Satu Obrolan",
    description:
      "Menyatukan deteksi penyakit, harga pasar harian DIY–Magelang, panduan jam semprot bebas hujan, kalkulator pupuk, dan arsip riwayat konsultasi dalam satu nomor.",
    icon: Layers,
  },
];

export default function KeunggulanSection() {
  return (
    <section id="keunggulan" className="bg-[#1C3518] text-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-mono uppercase tracking-widest text-[#C98A1C] mb-3">
            02 / Mengapa TaniPintar
          </p>
          <h2 className="text-white font-bold text-3xl sm:text-4xl lg:text-[2.6rem] leading-tight">
            Dirancang untuk Kondisi Nyata di Lahan
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {keunggulan.map((item) => (
            <div
              key={item.number}
              className="border-t border-white/20 pt-6 flex flex-col"
            >
              <div className="flex items-center justify-between mb-5">
                <span className="text-xs font-mono text-[#C98A1C] font-semibold">
                  {item.number}
                </span>
                <item.icon className="w-5 h-5 text-white/80" aria-hidden="true" />
              </div>

              <h3 className="text-white font-bold text-xl leading-snug mb-3">
                {item.title}
              </h3>

              <p className="text-white/75 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
