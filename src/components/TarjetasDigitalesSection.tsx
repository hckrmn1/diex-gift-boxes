"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Building2, Heart, Play, QrCode, Sparkles } from "lucide-react";
import { MUESTRAS_DEDICATORIAS } from "@/data/diexData";

export default function TarjetasDigitalesSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [abierta, setAbierta] = useState(false);

  const muestra = MUESTRAS_DEDICATORIAS[selectedIndex];

  return (
    <section
      id="tarjetas-qr"
      className="border-y border-[#233827]/10 bg-[#233827] py-20 text-[#F5EFE6] lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#C89B54]">
              <QrCode className="h-4 w-4" />
              Muestras en Vivo · Vercel QR
            </span>
            <h2 className="font-display mt-3 text-3xl font-semibold sm:text-4xl">
              Tarjetas Digitales Interactivas
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#F5EFE6]/80 sm:text-base">
              Cada box físico incluye una tarjeta impresa con un{" "}
              <strong>código QR dinámico</strong>. Al escanearlo, el
              destinatario abre una experiencia web animada con tu dedicatoria,
              audio o video.
            </p>

            <div className="mt-8 flex flex-col gap-3">
              {MUESTRAS_DEDICATORIAS.map((item, idx) => {
                const active = idx === selectedIndex;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setSelectedIndex(idx);
                      setAbierta(false);
                    }}
                    className={`flex items-center justify-between rounded-2xl border p-4 text-left transition-all ${
                      active
                        ? "border-[#C89B54] bg-[#F5EFE6]/10"
                        : "border-[#F5EFE6]/15 hover:border-[#F5EFE6]/35"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C89B54]/20 text-[#C89B54]">
                        {item.tipo === "B2C" ? (
                          <Heart className="h-5 w-5" />
                        ) : (
                          <Building2 className="h-5 w-5" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-semibold">
                          Muestra {item.tipo === "B2C" ? "Personal" : "Institucional"}: {item.destinatario}
                        </p>
                        <p className="text-xs text-[#F5EFE6]/65">
                          {item.remitente}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-[#C89B54]">
                      Ver
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Visor interactivo de la Tarjeta Digital */}
          <div className="lg:col-span-7">
            <div className="relative mx-auto max-w-lg rounded-[2rem] border border-[#F5EFE6]/15 bg-[#161D17] p-6 shadow-2xl sm:p-8">
              <div className="mb-5 flex items-center justify-between border-b border-[#F5EFE6]/10 pb-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#C89B54]" />
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#C89B54]">
                    {muestra.tipo === "B2C"
                      ? "Tarjeta Emotiva Personal"
                      : "Salutación Institucional"}
                  </span>
                </div>
                <span className="rounded-full bg-[#F5EFE6]/10 px-3 py-1 text-[11px] text-[#F5EFE6]/80">
                  {muestra.box}
                </span>
              </div>

              <AnimatePresence mode="wait">
                {!abierta ? (
                  <motion.div
                    key="sobre-cerrado"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    className="flex flex-col items-center py-10 text-center"
                  >
                    <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-2xl border border-[#C89B54]/40 bg-[#233827] text-[#C89B54] shadow-lg">
                      <QrCode className="h-10 w-10" />
                    </div>
                    <p className="font-display text-2xl font-medium">
                      Tienes un mensaje especial
                    </p>
                    <p className="mt-1 text-xs text-[#F5EFE6]/70">
                      De: {muestra.remitente}
                    </p>
                    <button
                      onClick={() => setAbierta(true)}
                      className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#C89B54] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#161D17] transition hover:bg-[#F5EFE6]"
                    >
                      Abrir Tarjeta Digital
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="sobre-abierto"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    className="space-y-4 rounded-2xl bg-[#FBF8F3] p-6 text-[#161D17]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#B86B43]">
                        Para: {muestra.destinatario}
                      </span>
                      <button
                        onClick={() => setAbierta(false)}
                        className="text-xs font-semibold text-[#233827]/60 hover:text-[#233827]"
                      >
                        Cerrar
                      </button>
                    </div>
                    <p className="font-display text-xl leading-relaxed text-[#233827]">
                      “{muestra.mensaje}”
                    </p>
                    {muestra.mediaUrl && (
                      <div className="flex items-center justify-between rounded-xl bg-[#EFE4D4] px-4 py-3">
                        <div className="flex items-center gap-2.5 text-xs font-semibold text-[#233827]">
                          <Play className="h-4 w-4 fill-[#B86B43] text-[#B86B43]" />
                          <span>{muestra.mediaUrl}</span>
                        </div>
                        <span className="text-[10px] uppercase tracking-wider text-[#B86B43]">
                          Multimedia
                        </span>
                      </div>
                    )}
                    <p className="pt-2 text-right text-xs font-semibold text-[#233827]/75">
                      — {muestra.remitente}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
