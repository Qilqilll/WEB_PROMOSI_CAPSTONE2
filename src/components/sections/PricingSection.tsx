"use client";

import { Check, ArrowRight, X, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PricingPlan } from "@/components/PaymentModal";

interface PricingSectionProps {
  onSelectPlan: (plan: PricingPlan) => void;
}

export const PRICING_PLANS: (PricingPlan & {
  features: string[];
  notIncluded?: string[];
  isPopular?: boolean;
})[] = [
  {
    id: "musim",
    name: "Paket 1 Musim Tanam",
    price: 49000,
    originalPrice: 99000,
    period: "3 Bulan Penuh",
    badge: "1 Siklus Panen",
    description:
      "Untuk petani mandiri yang sedang menggarap 1 siklus tanam cabai atau padi di wilayah DIY & Magelang.",
    features: [
      "1 Nomor WhatsApp Terdaftar & Terverifikasi",
      "Konsultasi Foto Penyakit Cabai & Padi Unlimited",
      "Skrining 11 Penyakit Utama Cabai & Padi (RAG Engine)",
      "Laporan Terstruktur: Nama, Patogen, & 3 Pilar Solusi",
      "Kalkulator Dosis Pupuk & Pestisida (Standar Kementan)",
      "Pembaruan Harga Pasar Harian DIY–Magelang",
      "Penyimpanan Riwayat Konsultasi (Ketik 'riwayat')",
    ],
    notIncluded: [
      "Spray Advisory & Prediksi Cuaca Mikro Desa",
      "Prioritas Jalur Server Cepat",
      "Multi-Nomor WhatsApp Kelompok Tani",
    ],
  },
  {
    id: "sukses",
    name: "Paket Petani Sukses",
    price: 149000,
    originalPrice: 299000,
    period: "1 Tahun (4 Musim Tanam)",
    badge: "Paling Populer",
    isPopular: true,
    description:
      "Pendampingan penuh sepanjang tahun dengan fitur cuaca mikro dan panduan jam semprot—setara ~Rp 12.000/bulan.",
    features: [
      "Semua Fasilitas Paket 1 Musim Tanam",
      "Akses Penuh 1 Tahun (365 Hari Non-Stop)",
      "Spray Advisory (Panduan Jam Semprot Aman Cuaca)",
      "Prakiraan Cuaca Mikro Open-Meteo API",
      "Prioritas Jalur Server Cepat (< 2 Detik)",
      "Unduh Rekap Laporan Kesehatan Tanaman (PDF)",
      "Sertifikat Rekomendasi Pemupukan Presisi",
      "Pembaruan Otomatis Database Hama Baru",
      "Dukungan Konsultasi Kasus Rumit Tim Agronom",
    ],
  },
  {
    id: "gapoktan",
    name: "Paket Kelompok Tani",
    price: 499000,
    originalPrice: 999000,
    period: "1 Tahun (Multi-User)",
    badge: "Gapoktan & Desa",
    description:
      "Untuk Kelompok Tani (Poktan), Gapoktan, Koperasi Tani, atau pendampingan pertanian desa di DIY & Magelang.",
    features: [
      "Akses hingga 25 Nomor WhatsApp Petani Sekaligus",
      "Semua Fitur Unggulan Paket Petani Sukses",
      "Dashboard Monitoring Sebaran Hama Wilayah Desa",
      "Grup WhatsApp Pendampingan Eksklusif bersama Pakar",
      "1x Sesi Pelatihan Online Manajemen Hama & Pupuk",
      "Customer Support Prioritas 24 Jam",
      "Laporan Kesehatan Lahan Terpadu Tiap Bulan",
    ],
  },
];

export default function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const formatRupiah = (num: number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(num);

  return (
    <section
      id="paket-harga"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-b border-[#141F12]/10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-mono uppercase tracking-widest text-[#2D5A27] mb-3">
            04 / Paket Lisensi
          </p>
          <h2 className="text-[#141F12] font-bold text-3xl sm:text-4xl lg:text-[2.6rem] leading-tight mb-3">
            Pilihan Paket Lisensi TaniPintar Bot
          </h2>
          <p className="text-[#4F5D4A] text-sm sm:text-base leading-relaxed">
            Nomor WhatsApp bot bersifat privat untuk menjaga kecepatan respons
            server 24 jam. Pilih durasi langganan sesuai kebutuhan lahan Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PRICING_PLANS.map((plan) => {
            const isPopular = Boolean(plan.isPopular);
            return (
              <div
                key={plan.id}
                className={`rounded-2xl p-7 sm:p-8 flex flex-col justify-between border transition-colors ${
                  isPopular
                    ? "bg-[#1C3518] text-white border-[#1C3518]"
                    : "bg-[#F7F4ED] text-[#141F12] border-[#141F12]/12"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`text-[11px] font-mono uppercase tracking-wider font-semibold px-2.5 py-1 rounded-md ${
                        isPopular
                          ? "bg-[#C98A1C] text-[#141F12]"
                          : "bg-[#141F12]/8 text-[#1C3518]"
                      }`}
                    >
                      {plan.badge}
                    </span>
                    <span
                      className={`text-xs font-mono ${
                        isPopular ? "text-white/70" : "text-[#4F5D4A]"
                      }`}
                    >
                      {plan.period}
                    </span>
                  </div>

                  <h3
                    className={`text-xl font-bold mb-2 ${
                      isPopular ? "text-white" : "text-[#141F12]"
                    }`}
                  >
                    {plan.name}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed mb-6 ${
                      isPopular ? "text-white/75" : "text-[#4F5D4A]"
                    }`}
                  >
                    {plan.description}
                  </p>

                  <div
                    className={`pb-6 mb-6 border-b ${
                      isPopular ? "border-white/15" : "border-[#141F12]/12"
                    }`}
                  >
                    <div className="flex items-baseline gap-2.5">
                      <span
                        className={`text-3xl sm:text-4xl font-bold font-mono tracking-tight ${
                          isPopular ? "text-white" : "text-[#141F12]"
                        }`}
                      >
                        {formatRupiah(plan.price)}
                      </span>
                      <span
                        className={`text-xs font-mono line-through ${
                          isPopular ? "text-white/45" : "text-[#4F5D4A]/60"
                        }`}
                      >
                        {formatRupiah(plan.originalPrice)}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-2.5 mb-8">
                    {plan.features.map((feat, i) => (
                      <li
                        key={i}
                        className={`flex items-start gap-2.5 text-xs sm:text-[13px] leading-snug ${
                          isPopular ? "text-white/90" : "text-[#141F12]/85"
                        }`}
                      >
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isPopular ? "text-[#8BC34A]" : "text-[#2D5A27]"
                          }`}
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}

                    {plan.notIncluded &&
                      plan.notIncluded.map((feat, i) => (
                        <li
                          key={`excluded-${i}`}
                          className="flex items-start gap-2.5 text-xs sm:text-[13px] leading-snug text-[#4F5D4A]/65"
                        >
                          <X
                            className="w-4 h-4 shrink-0 mt-0.5 text-[#4F5D4A]/50"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                  </ul>
                </div>

                <Button
                  type="button"
                  onClick={() => onSelectPlan(plan)}
                  className={`w-full h-11 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                    isPopular
                      ? "bg-[#1F9D4E] hover:bg-[#198240] text-white"
                      : "bg-[#1C3518] hover:bg-[#2D5A27] text-white"
                  }`}
                >
                  <span>Pilih {plan.name}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex items-center gap-2 text-xs text-[#4F5D4A]">
          <ShieldCheck className="w-4 h-4 text-[#2D5A27] shrink-0" aria-hidden="true" />
          <span>
            Verifikasi pembayaran otomatis melalui QRIS, Virtual Account Bank, dan e-Wallet. Nomor bot langsung aktif setelah pembayaran.
          </span>
        </div>
      </div>
    </section>
  );
}
