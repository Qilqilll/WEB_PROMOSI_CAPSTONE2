"use client";

import { ArrowRight, CreditCard, Camera, FileCheck2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const langkah = [
  {
    icon: CreditCard,
    number: "01",
    title: "Pilih Paket & Selesaikan Pembayaran",
    description:
      "Pilih paket 1 Musim atau 1 Tahun. Pembayaran QRIS atau Transfer Bank langsung membuka nomor resmi WhatsApp dan token aktivasi Anda.",
    highlight: "Nomor resmi aktif seketika",
  },
  {
    icon: Camera,
    number: "02",
    title: "Kirim Foto Tanaman atau Ketik Gejala",
    description:
      "Simpan nomor bot ke kontak WhatsApp. Saat cabai atau padi menunjukkan gejala sakit, kirim foto bagian yang terdampak langsung dari sawah.",
    highlight: "Cukup kamera HP biasa",
  },
  {
    icon: FileCheck2,
    number: "03",
    title: "Terima Diagnosis & 3 Solusi Praktis",
    description:
      "Dalam waktu kurang dari 5 detik, bot mengirim nama penyakit, patogen penyebab, serta 3 langkah penanganan mekanis, sanitasi, dan kimiawi.",
    highlight: "Takaran dosis terukur",
  },
];

interface CaraPakaiSectionProps {
  onOpenPricing?: () => void;
}

export default function CaraPakaiSection({ onOpenPricing }: CaraPakaiSectionProps) {
  const handleCtaClick = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    const el = document.getElementById("paket-harga");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else if (onOpenPricing) {
      onOpenPricing();
    }
  };

  return (
    <section id="cara-pakai" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F7F4ED] border-b border-[#141F12]/10">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-mono uppercase tracking-widest text-[#2D5A27] mb-3">
            03 / Alur Penggunaan
          </p>
          <h2 className="text-[#141F12] font-bold text-3xl sm:text-4xl lg:text-[2.6rem] leading-tight mb-3">
            3 Langkah Memulai Konsultasi
          </h2>
          <p className="text-[#4F5D4A] text-sm sm:text-base leading-relaxed">
            Tidak perlu mengunduh aplikasi tambahan. Seluruh proses berjalan di
            WhatsApp yang sudah Anda gunakan sehari-hari.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-14">
          {langkah.map((item) => (
            <div
              key={item.number}
              className="border-t-2 border-[#1C3518] pt-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-bold text-[#2D5A27]">
                    LANGKAH {item.number}
                  </span>
                  <item.icon className="w-5 h-5 text-[#1C3518]" aria-hidden="true" />
                </div>

                <h3 className="font-bold text-lg text-[#141F12] mb-2.5 leading-snug">
                  {item.title}
                </h3>
                <p className="text-[#4F5D4A] text-sm leading-relaxed mb-5">
                  {item.description}
                </p>
              </div>

              <p className="text-xs font-mono text-[#2D5A27] pt-3 border-t border-[#141F12]/10">
                {item.highlight}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-white border border-[#141F12]/12 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-[#141F12] mb-1">
              Siap menjaga tanaman cabai &amp; padi Anda musim ini?
            </h3>
            <p className="text-[#4F5D4A] text-sm">
              Akses penuh 1 musim tanam tersedia mulai Rp 49.000 dengan dukungan 24 jam.
            </p>
          </div>

          <Button
            type="button"
            onClick={handleCtaClick}
            className="bg-[#1F9D4E] hover:bg-[#198240] text-white font-semibold px-6 h-11 rounded-xl text-sm shrink-0 transition-colors duration-150 flex items-center gap-2 cursor-pointer"
          >
            <span>Pilih Paket Langganan</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}
