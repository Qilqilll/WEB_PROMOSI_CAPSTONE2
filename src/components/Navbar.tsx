"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Beranda", href: "#beranda" },
  { label: "Fitur", href: "#fitur" },
  { label: "Keunggulan", href: "#keunggulan" },
  { label: "Cara Pakai", href: "#cara-pakai" },
  { label: "Paket Harga", href: "#paket-harga" },
  { label: "Testimoni", href: "#testimoni" },
];

interface NavbarProps {
  onOpenPricing?: () => void;
}

export default function Navbar({ onOpenPricing }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("beranda");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);

      const sections = navLinks.map((l) => l.href.replace("#", "")).reverse();
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(section);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleCtaClick = () => {
    setMobileOpen(false);
    const el = document.getElementById("paket-harga");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else if (onOpenPricing) {
      onOpenPricing();
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        isScrolled
          ? "bg-[#1C3518]/95 backdrop-blur-md border-b border-white/15 shadow-sm"
          : "bg-[#1C3518] border-b border-white/10"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a
            href="#beranda"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#beranda");
            }}
            className="flex items-center gap-3 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded-lg"
          >
            <div className="w-9 h-9 rounded-lg overflow-hidden border border-white/25 bg-white shrink-0">
              <Image
                src="/images/logo-tanipintar.jpg"
                alt="Logo TaniPintar Bot"
                width={36}
                height={36}
                className="w-full h-full object-cover"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="text-white font-bold text-base leading-none tracking-tight">
                TaniPintar Bot
              </span>
              <span className="text-white/65 text-[11px] mt-0.5 hidden sm:block">
                Asisten Pertanian WhatsApp
              </span>
            </div>
          </a>

          <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => handleNavClick(link.href)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    isActive
                      ? "text-white bg-white/15"
                      : "text-white/75 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Button
              type="button"
              onClick={handleCtaClick}
              className="hidden md:flex bg-[#1F9D4E] hover:bg-[#198240] text-white font-semibold px-4 py-2 h-9 rounded-lg text-xs transition-colors duration-150 items-center gap-1.5 cursor-pointer"
            >
              <span>Pilih Paket</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Button>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={mobileOpen}
              className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <div
              className="w-9 h-9 rounded-lg bg-white/95 p-0.5 flex items-center justify-center shrink-0"
              title="Universitas Muhammadiyah Yogyakarta"
            >
              <Image
                src="/images/logo-umy.png"
                alt="Logo Universitas Muhammadiyah Yogyakarta"
                width={32}
                height={32}
                className="w-full h-full object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[#1C3518] border-t border-white/10 px-4 py-4 space-y-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace("#", "");
            return (
              <button
                key={link.href}
                type="button"
                onClick={() => handleNavClick(link.href)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? "bg-white/15 text-white font-semibold"
                    : "text-white/75 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.label}
              </button>
            );
          })}
          <div className="pt-3 border-t border-white/10">
            <Button
              type="button"
              onClick={handleCtaClick}
              className="w-full bg-[#1F9D4E] hover:bg-[#198240] text-white font-semibold h-10 rounded-lg text-sm cursor-pointer"
            >
              Pilih Paket — Mulai Rp 49.000
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
