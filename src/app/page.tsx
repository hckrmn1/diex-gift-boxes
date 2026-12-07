"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CatalogoDeslizable from "@/components/CatalogoDeslizable";
import TarjetasDigitalesSection from "@/components/TarjetasDigitalesSection";
import DedicatoriasSection from "@/components/DedicatoriasSection";
import LogisticaB2BSection from "@/components/LogisticaB2BSection";
import AdminModal from "@/components/AdminModal";
import { DedicatoriaMuestra, MUESTRAS_DEDICATORIAS } from "@/data/diexData";

const STORAGE_KEY = "diex_dedicatorias_v1";

export default function Home() {
  const [adminOpen, setAdminOpen] = useState(false);
  const [dedicatorias, setDedicatorias] = useState<DedicatoriaMuestra[]>(
    MUESTRAS_DEDICATORIAS
  );

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setDedicatorias(JSON.parse(saved));
      }
    } catch {
      // Ignorar errores de almacenamiento
    }
  }, []);

  const guardarLista = (nuevaLista: DedicatoriaMuestra[]) => {
    setDedicatorias(nuevaLista);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nuevaLista));
    } catch {
      // Ignorar errores de almacenamiento
    }
  };

  const handleNuevaDedicatoria = (nueva: DedicatoriaMuestra) => {
    guardarLista([nueva, ...dedicatorias]);
  };

  const handleMarcarQR = (id: string) => {
    const actualizada = dedicatorias.map((d) =>
      d.id === id ? { ...d, estado: "QR Generado" as const } : d
    );
    guardarLista(actualizada);
  };

  return (
    <div className="min-h-screen bg-[#F5EFE6] text-[#161D17]">
      <Navbar onOpenAdmin={() => setAdminOpen(true)} />

      <main>
        <HeroSection />
        <CatalogoDeslizable />
        <TarjetasDigitalesSection />
        <DedicatoriasSection onNuevaDedicatoria={handleNuevaDedicatoria} />
        <LogisticaB2BSection />
      </main>

      <footer className="border-t border-[#233827]/10 bg-[#161D17] py-10 text-[#F5EFE6]/80">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center text-xs sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div>
            <p className="font-display text-base font-semibold text-[#F5EFE6]">
              DIEX Gift Boxes La Paz
            </p>
            <p className="mt-1 text-[#F5EFE6]/60">
              Boxes Temáticos &amp; Experiencias Digitales QR · La Paz y El
              Alto, Bolivia
            </p>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setAdminOpen(true)}
              className="underline-offset-4 hover:text-[#C89B54] hover:underline"
            >
              Personal Autorizado
            </button>
            <span>·</span>
            <span>© 2026 DIEX Gift Boxes</span>
          </div>
        </div>
      </footer>

      <AdminModal
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        dedicatorias={dedicatorias}
        onMarcarQR={handleMarcarQR}
      />
    </div>
  );
}
