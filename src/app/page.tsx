"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import InformacionSection from "@/components/InformacionSection";
import CatalogoDeslizable from "@/components/CatalogoDeslizable";
import TarjetasDigitalesSection from "@/components/TarjetasDigitalesSection";
import DedicatoriasSection from "@/components/DedicatoriasSection";
import LogisticaB2BSection from "@/components/LogisticaB2BSection";
import AdminModal from "@/components/AdminModal";
import { DedicatoriaMuestra, MUESTRAS_DEDICATORIAS } from "@/data/diexData";

const STORAGE_KEY = "diex_dedicatorias_v2";

export default function Home() {
  const [adminOpen, setAdminOpen] = useState(false);
  const [dedicatorias, setDedicatorias] = useState<DedicatoriaMuestra[]>(
    MUESTRAS_DEDICATORIAS
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          setDedicatorias(JSON.parse(saved));
        }
      } catch {
        // Ignorar errores de almacenamiento
      }
    }, 0);
    return () => clearTimeout(timer);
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
    <div className="min-h-screen bg-[#F8F4E9] text-[#493220]">
      <Navbar onOpenAdmin={() => setAdminOpen(true)} />

      <main>
        <HeroSection />
        <InformacionSection />
        <CatalogoDeslizable />
        <TarjetasDigitalesSection />
        <DedicatoriasSection onNuevaDedicatoria={handleNuevaDedicatoria} />
        <LogisticaB2BSection />
      </main>

      <footer className="border-t border-[#1C4331]/15 bg-[#493220] py-10 text-[#F8F4E9]/85">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center text-xs sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div>
            <p className="font-display text-base font-semibold text-[#F8F4E9]">
              DIEX Gift Boxes La Paz
            </p>
            <p className="mt-1 text-[#F8F4E9]/65">
              Boxes Temáticos &amp; Experiencias Digitales QR · La Paz y El
              Alto, Bolivia
            </p>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setAdminOpen(true)}
              className="underline-offset-4 hover:text-[#CD7E31] hover:underline"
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
