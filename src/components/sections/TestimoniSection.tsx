"use client";

import { useState, useEffect, useCallback } from "react";
import { toast } from "sonner";
import { Star, Plus, Loader2, Send, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export type Testimoni = {
  id: number;
  nama: string;
  lokasi: string;
  komoditas: string;
  rating: number;
  komentar: string;
  created_at: string;
  isNew?: boolean;
};

const defaultTestimoni: Testimoni[] = [
  {
    id: 7,
    nama: "Pak Bambang Hermanto",
    lokasi: "Kab. Magelang, Jateng",
    komoditas: "cabai",
    rating: 5,
    komentar:
      "Harga pasar cabai rawit Magelang sangat akurat, saya jadi punya patokan jelas saat panen dan tidak mudah ditawar rendah tengkulak.",
    created_at: "2024-10-28",
  },
  {
    id: 8,
    nama: "Bu Siti Aminah",
    lokasi: "Kab. Sleman, DIY",
    komoditas: "padi",
    rating: 5,
    komentar:
      "Panduan jam semprot jam 6 pagi cocok sekali, padi kami bebas hama wereng batang coklat di musim tanam ini.",
    created_at: "2024-11-01",
  },
  {
    id: 9,
    nama: "Mas Wahyu Prasetyo",
    lokasi: "Kulon Progo, DIY",
    komoditas: "cabai",
    rating: 5,
    komentar:
      "Bot aktif 24 jam nonstop dan cepat membalas. Kirim foto daun cabai malam hari langsung dapat analisa dan arahan tindakan.",
    created_at: "2024-11-05",
  },
  {
    id: 10,
    nama: "Pak Sugeng Priyono",
    lokasi: "Kab. Bantul, DIY",
    komoditas: "padi",
    rating: 5,
    komentar:
      "Cocok untuk kelompok tani. Kami pakai paket 1 tahun dan biayanya terjangkau kalau dibagi bersama anggota.",
    created_at: "2024-11-10",
  },
  {
    id: 19,
    nama: "Bu Endang Sulastri",
    lokasi: "Gunungkidul, DIY",
    komoditas: "keduanya",
    rating: 5,
    komentar:
      "Lahan tadah hujan butuh perhitungan cuaca yang pas. TaniPintar Bot membantu menentukan waktu semprot dan pemupukan.",
    created_at: "2024-12-05",
  },
  {
    id: 13,
    nama: "Mas Arif Wicaksono",
    lokasi: "Kab. Temanggung, Jateng",
    komoditas: "cabai",
    rating: 5,
    komentar:
      "Cabai rawit merah di lahan lereng gunung tumbuh lebih sehat. Rekomendasi nutrisi kalsium dan boronnya pas takarannya.",
    created_at: "2024-11-18",
  },
  {
    id: 1,
    nama: "Pak Slamet Riyadi",
    lokasi: "Kab. Blitar, Jatim",
    komoditas: "cabai",
    rating: 5,
    komentar:
      "Tanaman cabai terserang virus kuning langsung difoto dan bot kasih solusi obat serta dosisnya dengan jelas.",
    created_at: "2024-10-01",
  },
  {
    id: 2,
    nama: "Bu Sari Dewi",
    lokasi: "Kab. Majalengka, Jabar",
    komoditas: "padi",
    rating: 5,
    komentar:
      "Fitur jam semprot dan prediksi cuaca bikin hemat pestisida, dulu sering rugi karena menyemprot saat mau hujan.",
    created_at: "2024-10-05",
  },
  {
    id: 3,
    nama: "Mas Hendra Kurnia",
    lokasi: "Kab. Boyolali, Jateng",
    komoditas: "keduanya",
    rating: 5,
    komentar:
      "Praktis lewat WhatsApp tanpa aplikasi tambahan. Update harga pasar harian sangat membantu waktu panen tiba.",
    created_at: "2024-10-10",
  },
  {
    id: 4,
    nama: "Pak Ahmad Fauzi",
    lokasi: "Kab. Nganjuk, Jatim",
    komoditas: "cabai",
    rating: 5,
    komentar:
      "Kalkulator pupuk sesuai standar Kementan, pemakaian pupuk lebih hemat dan tanaman cabai lebih lebat.",
    created_at: "2024-10-15",
  },
  {
    id: 6,
    nama: "Pak Joko Susilo",
    lokasi: "Kab. Malang, Jatim",
    komoditas: "cabai",
    rating: 5,
    komentar:
      "Deteksi jamur antraknosa cabai cepat kurang dari 5 detik. Bahan aktif yang disarankan mudah dicari di kios tani.",
    created_at: "2024-10-25",
  },
  {
    id: 12,
    nama: "Bu Sri Mulyani",
    lokasi: "Kab. Klaten, Jateng",
    komoditas: "padi",
    rating: 5,
    komentar:
      "Puas dengan ramalan cuaca mikro tingkat desa. Prediksi hujan membantu menjadwalkan pemupukan lebih tepat.",
    created_at: "2024-11-15",
  },
];

const INITIAL_VISIBLE_COUNT = 6;

export default function TestimoniSection() {
  const [testimoni, setTestimoni] = useState<Testimoni[]>(defaultTestimoni);
  const [showAll, setShowAll] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [hoverRating, setHoverRating] = useState(0);
  const [newlyAddedId, setNewlyAddedId] = useState<number | null>(null);

  const [form, setForm] = useState({
    nama: "",
    lokasi: "",
    komoditas: "",
    rating: 5,
    komentar: "",
  });

  useEffect(() => {
    let localItems: Testimoni[] = [];
    try {
      const saved = localStorage.getItem("tanipintar_local_testimoni");
      if (saved) {
        localItems = JSON.parse(saved);
      }
    } catch {
      // ignore storage errors
    }

    fetch("/api/testimoni")
      .then((r) => r.json())
      .then((d) => {
        if (d.data && d.data.length > 0) {
          const apiIds = new Set(d.data.map((item: Testimoni) => item.id));
          const unmergedLocal = localItems.filter((item) => !apiIds.has(item.id));
          setTestimoni([...unmergedLocal, ...d.data]);
        } else if (localItems.length > 0) {
          const defaultIds = new Set(defaultTestimoni.map((item) => item.id));
          const unmergedLocal = localItems.filter(
            (item) => !defaultIds.has(item.id)
          );
          setTestimoni([...unmergedLocal, ...defaultTestimoni]);
        }
      })
      .catch(() => {
        if (localItems.length > 0) {
          const defaultIds = new Set(defaultTestimoni.map((item) => item.id));
          const unmergedLocal = localItems.filter(
            (item) => !defaultIds.has(item.id)
          );
          setTestimoni([...unmergedLocal, ...defaultTestimoni]);
        }
      });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !form.nama.trim() ||
      !form.lokasi.trim() ||
      !form.komoditas ||
      !form.rating ||
      !form.komentar.trim()
    ) {
      toast.error("Mohon lengkapi semua field termasuk rating bintang.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/testimoni", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal mengirim ulasan");

      const createdId = (data.data && data.data[0]?.id) || Date.now();
      const newTesti: Testimoni = {
        id: createdId,
        nama: form.nama.trim(),
        lokasi: form.lokasi.trim(),
        komoditas: form.komoditas,
        rating: Number(form.rating),
        komentar: form.komentar.trim(),
        created_at: new Date().toISOString(),
        isNew: true,
      };

      setTestimoni((prev) => [newTesti, ...prev]);
      setNewlyAddedId(createdId);

      try {
        const saved = localStorage.getItem("tanipintar_local_testimoni");
        const parsed: Testimoni[] = saved ? JSON.parse(saved) : [];
        localStorage.setItem(
          "tanipintar_local_testimoni",
          JSON.stringify([newTesti, ...parsed])
        );
      } catch {
        // ignore storage errors
      }

      toast.success(
        "Terima kasih! Testimoni dan rating Anda telah berhasil ditampilkan."
      );
      setDialogOpen(false);
      setForm({ nama: "", lokasi: "", komoditas: "", rating: 5, komentar: "" });
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  };

  const getInitials = useCallback(
    (name: string) =>
      name
        .split(" ")
        .filter(Boolean)
        .map((n) => n[0])
        .join("")
        .substring(0, 2)
        .toUpperCase(),
    []
  );

  const getKomoditasLabel = (k: string) =>
    k === "cabai" ? "Cabai" : k === "padi" ? "Padi" : "Padi & Cabai";

  const visibleTestimoni = showAll
    ? testimoni
    : testimoni.slice(0, INITIAL_VISIBLE_COUNT);

  return (
    <section id="testimoni" className="bg-[#F7F4ED] py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-widest text-[#2D5A27] mb-3">
              05 / Pengalaman Pengguna
            </p>
            <h2 className="text-[#141F12] font-bold text-3xl sm:text-4xl lg:text-[2.6rem] leading-tight">
              Cerita dari Lahan Petani
            </h2>
            <p className="text-[#4F5D4A] text-sm sm:text-base mt-2 leading-relaxed">
              Masukan langsung dari petani cabai dan padi yang menggunakan
              TaniPintar Bot di keseharian budidaya.
            </p>
          </div>

          <Button
            type="button"
            onClick={() => setDialogOpen(true)}
            className="bg-[#1C3518] hover:bg-[#2D5A27] text-white rounded-xl gap-2 h-10 px-4 text-xs sm:text-sm font-semibold shrink-0 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Bagikan Pengalaman</span>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleTestimoni.map((t) => {
            const isUserHighlight = t.id === newlyAddedId;
            return (
              <article
                key={t.id}
                className={`bg-white rounded-2xl p-6 border flex flex-col justify-between transition-colors ${
                  isUserHighlight
                    ? "border-[#1F9D4E] ring-2 ring-[#1F9D4E]/20"
                    : "border-[#141F12]/10"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className="flex items-center gap-0.5"
                      aria-label={`Rating ${t.rating} dari 5`}
                    >
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className={`w-3.5 h-3.5 ${
                            s <= t.rating
                              ? "fill-[#C98A1C] text-[#C98A1C]"
                              : "text-[#141F12]/15 fill-[#141F12]/15"
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                    </div>

                    {isUserHighlight && (
                      <span className="text-[11px] font-mono font-semibold text-[#1F9D4E]">
                        Baru dikirim
                      </span>
                    )}
                  </div>

                  <p className="text-[#141F12] text-sm leading-relaxed mb-6">
                    &ldquo;{t.komentar}&rdquo;
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-[#141F12]/10">
                  <div className="w-9 h-9 rounded-full bg-[#1C3518] text-white flex items-center justify-center text-xs font-mono font-semibold shrink-0">
                    {getInitials(t.nama)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[#141F12] font-semibold text-sm truncate">
                      {t.nama}
                    </p>
                    <p className="text-[#4F5D4A] text-xs truncate">
                      {t.lokasi} · {getKomoditasLabel(t.komoditas)}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {testimoni.length > INITIAL_VISIBLE_COUNT && (
          <div className="mt-8 flex justify-center">
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowAll((prev) => !prev)}
              className="border-[#141F12]/20 bg-white hover:bg-[#EFECE3] text-[#141F12] rounded-xl h-10 px-5 text-xs font-semibold gap-1.5 cursor-pointer"
            >
              {showAll ? (
                <>
                  <span>Tampilkan lebih sedikit</span>
                  <ChevronUp className="w-4 h-4" aria-hidden="true" />
                </>
              ) : (
                <>
                  <span>Lihat semua ulasan ({testimoni.length})</span>
                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                </>
              )}
            </Button>
          </div>
        )}

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="max-w-md rounded-2xl p-6 sm:p-7 bg-white border border-[#141F12]/15">
            <DialogHeader>
              <DialogTitle className="text-[#141F12] font-bold text-2xl">
                Bagikan Pengalaman Anda
              </DialogTitle>
              <p className="text-xs text-[#4F5D4A]">
                Ulasan dan rating Anda akan langsung tampil di halaman ini.
              </p>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4 mt-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold text-[#141F12]">
                    Nama Lengkap *
                  </Label>
                  <Input
                    placeholder="Contoh: Pak Budi"
                    value={form.nama}
                    onChange={(e) => setForm({ ...form, nama: e.target.value })}
                    className="rounded-lg text-sm"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold text-[#141F12]">
                    Lokasi / Daerah *
                  </Label>
                  <Input
                    placeholder="Contoh: Magelang, Jateng"
                    value={form.lokasi}
                    onChange={(e) =>
                      setForm({ ...form, lokasi: e.target.value })
                    }
                    className="rounded-lg text-sm"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs font-semibold text-[#141F12]">
                  Komoditas Tanam *
                </Label>
                <Select
                  value={form.komoditas}
                  onValueChange={(val) =>
                    setForm({ ...form, komoditas: String(val || "") })
                  }
                >
                  <SelectTrigger className="rounded-lg text-sm">
                    <SelectValue placeholder="Pilih jenis tanaman Anda..." />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    <SelectItem value="cabai">Cabai</SelectItem>
                    <SelectItem value="padi">Padi</SelectItem>
                    <SelectItem value="keduanya">
                      Padi &amp; Cabai (Keduanya)
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <Label className="text-xs font-semibold text-[#141F12]">
                    Penilaian *
                  </Label>
                  <span className="text-xs font-mono text-[#4F5D4A]">
                    {hoverRating || form.rating} / 5
                  </span>
                </div>
                <div className="flex items-center gap-1.5 p-2.5 rounded-xl bg-[#F7F4ED] border border-[#141F12]/10 justify-center">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setForm({ ...form, rating: s })}
                      onMouseEnter={() => setHoverRating(s)}
                      onMouseLeave={() => setHoverRating(0)}
                      className="p-1 cursor-pointer"
                      aria-label={`Beri rating ${s} bintang`}
                    >
                      <Star
                        className={`w-7 h-7 transition-colors ${
                          s <= (hoverRating || form.rating)
                            ? "fill-[#C98A1C] text-[#C98A1C]"
                            : "text-[#141F12]/20 fill-[#141F12]/10"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs font-semibold text-[#141F12]">
                  Ulasan Anda *
                </Label>
                <Textarea
                  placeholder="Ceritakan pengalaman Anda menggunakan TaniPintar Bot..."
                  value={form.komentar}
                  onChange={(e) =>
                    setForm({ ...form, komentar: e.target.value })
                  }
                  className="rounded-lg text-sm min-h-[95px]"
                  required
                />
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-[#1C3518] hover:bg-[#2D5A27] text-white rounded-xl h-11 font-semibold gap-2 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Mengirim Ulasan...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Kirim Testimoni</span>
                  </>
                )}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
