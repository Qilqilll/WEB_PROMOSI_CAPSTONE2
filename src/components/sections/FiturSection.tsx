"use client";

import Image from "next/image";

const FITUR_ITEMS = [
  {
    number: "01",
    title: "Konsultasi Teks 11 Penyakit",
    description:
      "Diagnosis gejala tanaman cabai & padi via WhatsApp. Memberikan laporan ringkas: nama penyakit, patogen penyebab, serta 3 pilar penanganan praktis (mekanis, sanitasi, dan kimiawi terdaftar).",
    meta: "Knowledge Base 11 Penyakit · Respon < 5 Detik",
    image: "/images/fitur/fitur-1.jpg",
    alt: "Konsultasi teks gejala daun cabai di TaniPintar Bot",
  },
  {
    number: "02",
    title: "Konsultasi Foto Multimodal AI",
    description:
      "Kirim foto daun, batang, atau buah sakit langsung dari kamera HP untuk dianalisis Gemini 1.5 Flash Vision. Dilengkapi guardrail agar tidak berspekulasi di luar cabai dan padi.",
    meta: "Gemini 1.5 Flash Vision · Guardrail Cabai & Padi",
    image: "/images/fitur/fitur-2.jpg",
    alt: "Petani mengambil foto tanaman cabai dengan smartphone di lahan",
  },
  {
    number: "03",
    title: "Harga Pasar Padi & Cabai",
    description:
      "Transparansi harga harian komoditas pangan acuan pasar lokal DIY & Magelang (Cabai Rawit Merah, Cabai Keriting, GKP, Beras Medium) dengan pembaruan otomatis.",
    meta: "Pasar Lokal DIY & Magelang · Pembaruan Harian",
    image: "/images/fitur/fitur-3.jpg",
    alt: "Pantauan harga pasar padi dan cabai melalui smartphone",
  },
  {
    number: "04",
    title: "Riwayat Konsultasi Petani",
    description:
      "Semua riwayat chat dan diagnosis tersimpan rapi. Cukup ketik 'riwayat' di WhatsApp untuk memanggil rekam medik tanaman, perkembangan penanganan, dan catatan PPL.",
    meta: "Perintah 'riwayat' di WA · Rekam Jejak Lahan",
    image: "/images/fitur/fitur-4.jpg",
    alt: "Tampilan riwayat konsultasi WhatsApp TaniPintar di smartphone",
  },
  {
    number: "05",
    title: "Prediksi Cuaca & Jam Semprot",
    description:
      "Prakiraan cuaca mikro lokal terintegrasi Open-Meteo API dengan Spray Advisory untuk menentukan jam paling aman menyemprot agar pupuk dan pestisida tidak tercuci hujan.",
    meta: "Open-Meteo API · Panduan Jam Semprot",
    image: "/images/fitur/fitur-5.jpg",
    alt: "Pemandangan langit mendung di area persawahan",
  },
  {
    number: "06",
    title: "Rekomendasi Nutrisi & Pupuk",
    description:
      "Kalkulator takaran dosis pupuk (Urea, NPK, SP-36, KCl, Silika) presisi per fase pertumbuhan (Vegetatif vs Generatif) untuk efisiensi biaya modal tani.",
    meta: "Kalkulator Dosis Presisi · Standar Kementan",
    image: "/images/fitur/fitur-6.jpg",
    alt: "Rekomendasi dosis pupuk dan nutrisi tanaman",
  },
];

export default function FiturSection() {
  return (
    <section id="fitur" className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-b border-[#141F12]/10">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-mono uppercase tracking-widest text-[#2D5A27] mb-3">
            01 / Kemampuan Asisten
          </p>
          <h2 className="text-[#141F12] font-bold text-3xl sm:text-4xl lg:text-[2.6rem] leading-tight mb-4">
            6 Fitur Utama TaniPintar Bot
          </h2>
          <p className="text-[#4F5D4A] text-sm sm:text-base leading-relaxed">
            Seluruh alur konsultasi difokuskan untuk komoditas cabai dan padi di
            wilayah DIY &amp; Magelang—dari identifikasi gejala hingga pantauan
            harga panen.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {FITUR_ITEMS.map((item) => (
            <article key={item.number} className="flex flex-col group">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#EFECE3] border border-[#141F12]/10 mb-5">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex items-baseline gap-2.5 mb-2">
                <span className="text-xs font-mono font-semibold text-[#2D5A27]">
                  {item.number}
                </span>
                <h3 className="text-[#141F12] font-bold text-lg leading-snug">
                  {item.title}
                </h3>
              </div>

              <p className="text-[#4F5D4A] text-sm leading-relaxed mb-4 flex-1">
                {item.description}
              </p>

              <p className="text-[11px] font-mono text-[#4F5D4A] pt-3 border-t border-[#141F12]/10">
                {item.meta}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
