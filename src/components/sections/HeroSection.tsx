"use client";

import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeroSectionProps {
  onOpenPricing?: () => void;
}

export default function HeroSection({ onOpenPricing }: HeroSectionProps) {
  const handleCtaClick = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    const el = document.getElementById("paket-harga");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else if (onOpenPricing) {
      onOpenPricing();
    }
  };

  const handleScrollToFeatures = () => {
    const el = document.getElementById("fitur");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="beranda"
      className="pt-16 bg-[#1C3518] text-white border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7 flex flex-col justify-between px-4 sm:px-6 lg:px-10 py-14 lg:py-20">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#C98A1C] mb-6">
              <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>DIY &amp; Magelang · Komoditas Cabai &amp; Padi</span>
            </div>

            <h1 className="text-white font-bold leading-[1.12] tracking-tight text-4xl sm:text-5xl lg:text-[3.4rem] mb-6">
              Tanaman cabai atau padi Anda tiba-tiba layu dan daunnya menguning?
            </h1>

            <p className="text-white/80 text-base sm:text-lg leading-relaxed max-w-2xl mb-8">
              Konsultasikan langsung lewat WhatsApp tanpa instal aplikasi baru.
              TaniPintar Bot membantu skrining 11 penyakit utama cabai dan padi,
              memantau harga pasar harian DIY–Magelang, serta memberi jadwal
              semprot dan takaran pupuk yang terukur.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-10">
              <Button
                type="button"
                onClick={handleCtaClick}
                className="bg-[#1F9D4E] hover:bg-[#198240] text-white font-semibold px-6 h-12 rounded-xl text-sm transition-colors duration-150 flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white shrink-0" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                <span>Beli Akses Bot — Mulai Rp 49.000</span>
              </Button>

              <Button
                type="button"
                variant="outline"
                onClick={handleScrollToFeatures}
                className="border-white/25 bg-transparent hover:bg-white/10 text-white px-6 h-12 rounded-xl text-sm font-semibold transition-colors duration-150 cursor-pointer"
              >
                <span>Pelajari 6 Fitur</span>
                <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
              </Button>
            </div>
          </div>

          {/* Grounded Spec Strip */}
          <dl className="pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <dt className="text-white/60 font-medium">Cakupan Penyakit</dt>
              <dd className="text-white font-semibold mt-0.5 font-mono">
                11 Penyakit Utama
              </dd>
            </div>
            <div>
              <dt className="text-white/60 font-medium">Waktu Diagnosis</dt>
              <dd className="text-white font-semibold mt-0.5 font-mono">
                &lt; 5 Detik via Foto/Teks
              </dd>
            </div>
            <div>
              <dt className="text-white/60 font-medium">Validasi Data</dt>
              <dd className="text-white font-semibold mt-0.5">
                Berbasis PPL &amp; Kementan
              </dd>
            </div>
          </dl>
        </div>

        {/* Right Showcase Column */}
        <div className="lg:col-span-5 bg-[#142611] px-6 sm:px-10 py-12 lg:py-16 flex flex-col items-center justify-center lg:border-l border-white/10">
          <div className="w-full max-w-[300px]">
            <div className="flex items-center justify-between text-[11px] font-mono text-white/70 uppercase tracking-wider mb-3">
              <span>Tangkapan Layar Asli</span>
              <span>WhatsApp Bot</span>
            </div>

            <div className="relative mx-auto w-[276px] sm:w-[292px]">
              {/* Side hardware buttons (Android volume & power) */}
              <div
                className="absolute -right-[3px] top-20 h-12 w-[3px] rounded-r-sm bg-white/25"
                aria-hidden="true"
              />
              <div
                className="absolute -right-[3px] top-36 h-8 w-[3px] rounded-r-sm bg-white/25"
                aria-hidden="true"
              />

              {/* Android outer bezel */}
              <div className="rounded-[2.2rem] bg-[#161A16] p-2.5 border-2 border-[#323A32] shadow-2xl">
                {/* Screen */}
                <div className="relative aspect-[9/19.5] rounded-[1.6rem] overflow-hidden bg-[#0B0E0B]">
                  {/* Punch-hole front camera */}
                  <div
                    className="absolute top-2.5 left-1/2 -translate-x-1/2 z-20 w-2.5 h-2.5 rounded-full bg-[#0B0E0B] ring-1 ring-white/20"
                    aria-hidden="true"
                  />
                  <Image
                    src="/images/whatsapp-screenshot.jpg"
                    alt="Tangkapan layar percakapan asli TaniPintar Bot di WhatsApp"
                    fill
                    sizes="292px"
                    className="object-cover object-top"
                    priority
                  />
                </div>
              </div>
            </div>

            <p className="text-white/75 text-xs leading-relaxed mt-4">
              Contoh balasan otomatis saat petani mengirim foto daun sakit:
              menampilkan nama penyakit, patogen, dan 3 langkah penanganan.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
