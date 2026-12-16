import Image from "next/image";
import { ShieldCheck, Mail } from "lucide-react";

export default function FooterSection() {
  return (
    <footer className="bg-[#141F12] text-white pt-16 pb-8 px-4 sm:px-6 lg:px-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg overflow-hidden bg-white border border-white/20 shrink-0">
              <Image
                src="/images/logo-tanipintar.jpg"
                alt="Logo TaniPintar Bot"
                width={36}
                height={36}
                className="w-full h-full object-cover"
              />
            </div>
            <Image
              src="/images/logo-umy.png"
              alt="Logo Universitas Muhammadiyah Yogyakarta"
              width={36}
              height={36}
              className="w-9 h-9 object-contain shrink-0"
            />
            <div>
              <p className="font-bold text-base leading-tight">
                TaniPintar Bot
              </p>
              <p className="text-white/55 text-[11px]">
                Universitas Muhammadiyah Yogyakarta
              </p>
            </div>
          </div>
          <p className="text-white/70 text-xs leading-relaxed">
            Layanan konsultasi penyakit tanaman cabai dan padi, pantauan harga
            pasar DIY–Magelang, dan panduan budidaya langsung di WhatsApp.
          </p>
          <p className="text-xs font-mono text-[#C98A1C]">
            Lisensi mulai Rp 49.000 / musim
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-sm mb-4 text-white">Navigasi</h4>
          <ul className="space-y-2.5 text-xs text-white/70">
            <li>
              <a href="#beranda" className="hover:text-white transition-colors">
                Beranda
              </a>
            </li>
            <li>
              <a href="#fitur" className="hover:text-white transition-colors">
                6 Fitur Utama
              </a>
            </li>
            <li>
              <a
                href="#keunggulan"
                className="hover:text-white transition-colors"
              >
                Keunggulan
              </a>
            </li>
            <li>
              <a
                href="#cara-pakai"
                className="hover:text-white transition-colors"
              >
                Cara Memulai
              </a>
            </li>
            <li>
              <a
                href="#paket-harga"
                className="hover:text-white transition-colors"
              >
                Paket &amp; Harga
              </a>
            </li>
            <li>
              <a
                href="#testimoni"
                className="hover:text-white transition-colors"
              >
                Testimoni Petani
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-sm mb-4 text-white">
            Komoditas Fokus
          </h4>
          <ul className="space-y-3 text-xs text-white/70 leading-relaxed">
            <li>
              <strong className="text-white font-semibold">Tanaman Cabai:</strong>{" "}
              Antraknosa (Patek), Virus Kuning Gemini, Layu Bakteri, Trips,
              Busuk Buah.
            </li>
            <li>
              <strong className="text-white font-semibold">Tanaman Padi:</strong>{" "}
              Wereng Cokelat, Blas Daun, Hawar Daun Bakteri (HDB), Penggerek
              Batang.
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-sm mb-4 text-white">
            Dukungan &amp; Pembayaran
          </h4>
          <p className="text-white/70 text-xs leading-relaxed mb-4">
            Nomor bot privat diberikan khusus kepada pelanggan aktif untuk
            menjaga kecepatan respons server 24 jam.
          </p>
          <div className="space-y-2 text-xs text-white/70">
            <p className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-white/60" aria-hidden="true" />
              <a
                href="mailto:support@tanipintar.id"
                className="text-white hover:underline"
              >
                support@tanipintar.id
              </a>
            </p>
            <p className="flex items-center gap-2 text-[#8BC34A]">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Verifikasi Otomatis QRIS &amp; Virtual Account</span>
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/50">
        <p>© 2026 TaniPintar Bot. Seluruh hak cipta dilindungi.</p>
        <p>Wilayah layanan: Daerah Istimewa Yogyakarta &amp; Magelang</p>
      </div>
    </footer>
  );
}
