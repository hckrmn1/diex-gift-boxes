"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import {
  Building2,
  Check,
  Copy,
  Gift,
  Heart,
  PartyPopper,
  Play,
  QrCode,
  Search,
  Sparkles,
  Volume2,
} from "lucide-react";
import { MUESTRAS_DEDICATORIAS, DedicatoriaMuestra } from "@/data/diexData";

const ANIMATION_PARTICLES: Record<
  DedicatoriaMuestra["animacion"],
  { emoji: string; label: string; accent: string }
> = {
  carino: { emoji: "💛", label: "Abrazo Familiar", accent: "#CD7E31" },
  corporativo: { emoji: "🏆", label: "Distinción Institucional", accent: "#1C4331" },
  celebracion: { emoji: "🎉", label: "Celebración Especial", accent: "#CD7E31" },
  aniversario: { emoji: "✨", label: "Momento Inolvidable", accent: "#CD7E31" },
};

export default function TarjetasDigitalesSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [abierta, setAbierta] = useState(false);
  const [codigoInput, setCodigoInput] = useState("");
  const [copiado, setCopiado] = useState(false);
  const [errorCodigo, setErrorCodigo] = useState("");

  const muestra = MUESTRAS_DEDICATORIAS[selectedIndex];
  const particle = ANIMATION_PARTICLES[muestra.animacion];
  const qrValue = `https://diex-gift-boxes.vercel.app/?code=${muestra.codigo}#tarjetas-qr`;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const codeParam = params.get("code");
    if (!codeParam) return;
    const idx = MUESTRAS_DEDICATORIAS.findIndex(
      (m) => m.codigo.toUpperCase() === codeParam.trim().toUpperCase()
    );
    if (idx === -1) return;
    const timer = setTimeout(() => {
      setSelectedIndex(idx);
      setAbierta(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const handleBuscarCodigo = (e: React.FormEvent) => {
    e.preventDefault();
    const q = codigoInput.trim().toUpperCase();
    if (!q) return;
    const idx = MUESTRAS_DEDICATORIAS.findIndex(
      (m) => m.codigo.toUpperCase() === q
    );
    if (idx !== -1) {
      setSelectedIndex(idx);
      setAbierta(true);
      setErrorCodigo("");
    } else {
      setErrorCodigo("Código no encontrado. Prueba con DIEX-2026-001 a 004.");
    }
  };

  const handleCopiarCodigo = () => {
    navigator.clipboard?.writeText(muestra.codigo);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2000);
  };

  return (
    <section
      id="tarjetas-qr"
      className="border-y border-[#1C4331]/15 bg-[#1C4331] py-20 text-[#F8F4E9] lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Columna izquierda: Ejemplos hardcoded + buscador por código */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#CD7E31]">
              <QrCode className="h-4 w-4" />
              Ejemplos en Vivo · Código &amp; QR
            </span>
            <h2 className="font-display mt-3 text-3xl font-semibold sm:text-4xl">
              Dedicatorias Digitales Animadas
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#F8F4E9]/80 sm:text-base">
              Cada box físico incluye una tarjeta impresa con un{" "}
              <strong className="text-[#F8F4E9]">código único y QR</strong>.
              Selecciona un ejemplo o ingresa un código para ver la experiencia
              animada en el teléfono.
            </p>

            {/* Buscador por código */}
            <form onSubmit={handleBuscarCodigo} className="mt-6">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#F8F4E9]/50" />
                  <input
                    type="text"
                    value={codigoInput}
                    onChange={(e) => {
                      setCodigoInput(e.target.value);
                      if (errorCodigo) setErrorCodigo("");
                    }}
                    placeholder="Ingresa código (ej. DIEX-2026-003)"
                    className="w-full rounded-xl border border-[#F8F4E9]/20 bg-[#493220]/40 py-2.5 pr-3 pl-10 text-xs text-[#F8F4E9] placeholder:text-[#F8F4E9]/45 outline-none focus:border-[#CD7E31]"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-xl bg-[#CD7E31] px-4 py-2.5 text-xs font-bold text-[#F8F4E9] transition hover:bg-[#F8F4E9] hover:text-[#493220]"
                >
                  Abrir
                </button>
              </div>
              {errorCodigo && (
                <p className="mt-1.5 text-[11px] text-[#CD7E31]">{errorCodigo}</p>
              )}
            </form>

            {/* Lista de ejemplos hardcoded */}
            <div className="mt-6 flex flex-col gap-3">
              {MUESTRAS_DEDICATORIAS.map((item, idx) => {
                const active = idx === selectedIndex;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setSelectedIndex(idx);
                      setAbierta(false);
                      setErrorCodigo("");
                    }}
                    className={`flex items-center justify-between rounded-2xl border p-3.5 text-left transition-all ${
                      active
                        ? "border-[#CD7E31] bg-[#F8F4E9]/12 shadow-md"
                        : "border-[#F8F4E9]/15 hover:border-[#F8F4E9]/35"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#CD7E31]/20 text-[#CD7E31]">
                        {item.tipo === "B2B" ? (
                          <Building2 className="h-5 w-5" />
                        ) : item.animacion === "celebracion" ? (
                          <PartyPopper className="h-5 w-5" />
                        ) : (
                          <Heart className="h-5 w-5" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="rounded bg-[#CD7E31]/25 px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#F8F4E9]">
                            {item.codigo}
                          </span>
                          <span className="text-[10px] uppercase tracking-wider text-[#F8F4E9]/60">
                            {item.tipo === "B2C" ? "Personal" : "Institucional"}
                          </span>
                        </div>
                        <p className="mt-1 truncate text-sm font-semibold">
                          {item.destinatario}
                        </p>
                        <p className="truncate text-xs text-[#F8F4E9]/65">
                          De: {item.remitente}
                        </p>
                      </div>
                    </div>
                    <span className="ml-2 shrink-0 text-xs font-semibold text-[#CD7E31]">
                      {active ? "Activo" : "Ver"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Columna derecha: Visor interactivo + QR real */}
          <div className="lg:col-span-7">
            <div className="relative mx-auto max-w-2xl rounded-[2rem] border border-[#F8F4E9]/15 bg-[#493220] p-6 shadow-2xl sm:p-8">
              {/* Cabecera del visor */}
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#F8F4E9]/12 pb-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#CD7E31]" />
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#CD7E31]">
                    {particle.label}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopiarCodigo}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#F8F4E9]/20 bg-[#1C4331] px-3 py-1 font-mono text-[11px] font-bold text-[#F8F4E9] transition hover:border-[#CD7E31]"
                    title="Copiar código de dedicatoria"
                  >
                    {copiado ? (
                      <Check className="h-3 w-3 text-[#CD7E31]" />
                    ) : (
                      <Copy className="h-3 w-3 text-[#CD7E31]" />
                    )}
                    {muestra.codigo}
                  </button>
                  <span className="rounded-full bg-[#F8F4E9]/10 px-3 py-1 text-[11px] text-[#F8F4E9]/85">
                    {muestra.box}
                  </span>
                </div>
              </div>

              <div className="grid items-center gap-6 md:grid-cols-12">
                {/* Tarjeta QR física simulada */}
                <div className="flex flex-col items-center rounded-2xl border border-[#1C4331]/20 bg-[#F8F4E9] p-4 text-center text-[#493220] shadow-inner md:col-span-4">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#CD7E31]">
                    Escanea el QR
                  </span>
                  <div className="my-3 rounded-xl bg-white p-2.5 shadow-sm ring-1 ring-[#1C4331]/10">
                    <QRCodeSVG
                      value={qrValue}
                      size={116}
                      bgColor="#FFFFFF"
                      fgColor="#1C4331"
                      level="M"
                    />
                  </div>
                  <p className="font-mono text-xs font-bold text-[#1C4331]">
                    {muestra.codigo}
                  </p>
                  <p className="mt-0.5 text-[10px] text-[#493220]/70">
                    Tarjeta impresa DIEX
                  </p>
                </div>

                {/* Experiencia animada en pantalla */}
                <div className="md:col-span-8">
                  <AnimatePresence mode="wait">
                    {!abierta ? (
                      <motion.div
                        key={`cerrada-${muestra.id}`}
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        className="flex flex-col items-center rounded-2xl border border-[#F8F4E9]/10 bg-[#1C4331]/45 px-6 py-9 text-center"
                      >
                        <motion.div
                          animate={{
                            y: [0, -6, 0],
                            rotate: [0, -3, 3, 0],
                          }}
                          transition={{
                            duration: 2.6,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#CD7E31]/50 bg-[#1C4331] text-[#CD7E31] shadow-lg"
                        >
                          <Gift className="h-8 w-8" />
                        </motion.div>

                        <p className="font-display text-2xl font-medium text-[#F8F4E9]">
                          Tienes un mensaje especial
                        </p>
                        <p className="mt-1 text-xs text-[#F8F4E9]/75">
                          De: {muestra.remitente}
                        </p>
                        <button
                          onClick={() => setAbierta(true)}
                          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#CD7E31] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#F8F4E9] shadow-lg transition hover:bg-[#F8F4E9] hover:text-[#493220]"
                        >
                          <Sparkles className="h-4 w-4" />
                          Abrir Dedicatoria Animada
                        </button>
                      </motion.div>
                    ) : (
                      <motion.div
                        key={`abierta-${muestra.id}`}
                        initial={{ opacity: 0, y: 18, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -16 }}
                        transition={{ duration: 0.45, ease: "easeOut" }}
                        className="relative overflow-hidden space-y-4 rounded-2xl bg-[#F8F4E9] p-6 text-[#493220] shadow-xl"
                      >
                        {/* Partículas animadas de celebración */}
                        <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-around opacity-75">
                          {[0, 1, 2, 3, 4].map((n) => (
                            <motion.span
                              key={n}
                              initial={{ y: -10, opacity: 0 }}
                              animate={{
                                y: [0, 14, 4],
                                opacity: [0, 1, 0.4],
                              }}
                              transition={{
                                duration: 2.2,
                                delay: n * 0.18,
                                repeat: Infinity,
                                repeatType: "reverse",
                              }}
                              className="text-sm"
                            >
                              {particle.emoji}
                            </motion.span>
                          ))}
                        </div>

                        <div className="relative flex items-center justify-between pt-2">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#CD7E31]">
                            Para: {muestra.destinatario}
                          </span>
                          <button
                            onClick={() => setAbierta(false)}
                            className="text-xs font-semibold text-[#1C4331]/65 hover:text-[#1C4331]"
                          >
                            Cerrar
                          </button>
                        </div>

                        <motion.p
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.15, duration: 0.45 }}
                          className="font-display text-lg leading-relaxed text-[#1C4331] sm:text-xl"
                        >
                          “{muestra.mensaje}”
                        </motion.p>

                        {muestra.mediaUrl && (
                          <div className="flex items-center justify-between rounded-xl border border-[#1C4331]/10 bg-[#EFE6D5] px-4 py-3">
                            <div className="flex items-center gap-2.5 text-xs font-semibold text-[#1C4331]">
                              <Play className="h-4 w-4 fill-[#CD7E31] text-[#CD7E31]" />
                              <span className="truncate">{muestra.mediaUrl}</span>
                            </div>
                            {/* Ecualizador animado */}
                            <div className="flex items-end gap-1 h-4 shrink-0 pl-2">
                              {[0.4, 0.9, 0.6, 1].map((h, i) => (
                                <motion.span
                                  key={i}
                                  animate={{ scaleY: [0.35, h, 0.45] }}
                                  transition={{
                                    duration: 0.7,
                                    delay: i * 0.15,
                                    repeat: Infinity,
                                    repeatType: "reverse",
                                  }}
                                  className="w-1 h-4 origin-bottom rounded-full bg-[#CD7E31]"
                                />
                              ))}
                              <Volume2 className="ml-1 h-3.5 w-3.5 text-[#1C4331]" />
                            </div>
                          </div>
                        )}

                        <div className="flex items-center justify-between border-t border-[#1C4331]/10 pt-3 text-xs">
                          <span className="font-mono text-[11px] font-bold text-[#CD7E31]">
                            #{muestra.codigo}
                          </span>
                          <span className="font-semibold text-[#493220]/80">
                            — {muestra.remitente}
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
