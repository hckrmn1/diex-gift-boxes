"use client";

import Image from "next/image";
import { Lock, MessageCircle, Menu, X } from "lucide-react";
import { useState } from "react";
import { WHATSAPP_NUMBER } from "@/data/diexData";

interface NavbarProps {
  onOpenAdmin: () => void;
}

export default function Navbar({ onOpenAdmin }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hola DIEX Gift Boxes, deseo información sobre sus boxes y cotizaciones."
  )}`;

  return (
    <header className="sticky top-0 z-40 border-b border-[#233827]/10 bg-[#F5EFE6]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#inicio" className="flex items-center gap-3 group">
          <div className="relative h-11 w-11 overflow-hidden rounded-xl border border-[#233827]/15 bg-[#FBF8F3] shadow-sm transition-transform group-hover:scale-105">
            <Image
              src="/logo-diex.png"
              alt="DIEX Gift Boxes"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div>
            <span className="font-display block text-lg font-bold tracking-tight text-[#233827]">
              DIEX
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B86B43]">
              Gift Boxes · La Paz
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 text-sm font-medium text-[#233827]/85 md:flex">
          <a href="#catalogo" className="transition-colors hover:text-[#B86B43]">
            Catálogo
          </a>
          <a href="#tarjetas-qr" className="transition-colors hover:text-[#B86B43]">
            Tarjetas QR
          </a>
          <a href="#dedicatorias" className="transition-colors hover:text-[#B86B43]">
            Enviar Dedicatoria
          </a>
          <a href="#empresas" className="transition-colors hover:text-[#B86B43]">
            Empresas &amp; Sindicatos
          </a>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#233827]/20 px-3.5 py-2 text-xs font-semibold text-[#233827] transition-all hover:border-[#233827] hover:bg-[#233827]/5"
            title="Acceso exclusivo para personal autorizado"
          >
            <Lock className="h-3.5 w-3.5" />
            Admin
          </button>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#233827] px-4 py-2 text-xs font-semibold text-[#F5EFE6] shadow-sm transition-all hover:bg-[#B86B43]"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Directo
          </a>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 text-[#233827] md:hidden"
          aria-label="Abrir menú"
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-[#233827]/10 bg-[#FBF8F3] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3 text-sm font-medium text-[#233827]">
            <a href="#catalogo" onClick={() => setMenuOpen(false)}>
              Catálogo
            </a>
            <a href="#tarjetas-qr" onClick={() => setMenuOpen(false)}>
              Tarjetas QR
            </a>
            <a href="#dedicatorias" onClick={() => setMenuOpen(false)}>
              Enviar Dedicatoria
            </a>
            <a href="#empresas" onClick={() => setMenuOpen(false)}>
              Empresas &amp; Sindicatos
            </a>
            <div className="mt-2 flex gap-2">
              <button
                onClick={() => {
                  setMenuOpen(false);
                  onOpenAdmin();
                }}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#233827]/25 py-2 text-xs font-semibold"
              >
                <Lock className="h-3.5 w-3.5" />
                Acceso Admin
              </button>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#233827] py-2 text-xs font-semibold text-[#F5EFE6]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
