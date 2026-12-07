"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { Check, ChevronLeft, ChevronRight, MessageCircle, QrCode } from "lucide-react";
import { BOXES_CATALOGO, WHATSAPP_NUMBER } from "@/data/diexData";

export default function CatalogoDeslizable() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (direction: "left" | "right") => {
    if (!sliderRef.current) return;
    const offset = direction === "left" ? -360 : 360;
    sliderRef.current.scrollBy({ left: offset, behavior: "smooth" });
  };

  return (
    <section id="catalogo" className="py-20 lg:py-24 bg-[#FBF8F3]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B86B43]">
              Catálogo Interactivo
            </span>
            <h2 className="font-display mt-2 text-3xl font-semibold text-[#161D17] sm:text-4xl">
              Boxes Temáticos Reutilizables
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#233827]/75 sm:text-base">
              Desliza para explorar nuestras líneas. Combinamos productos
              bolivianos selectos (Caranavi, Tarija, El Ceibo) con marcas
              tradicionales favoritas.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => scrollByCard("left")}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#233827]/20 bg-[#F5EFE6] text-[#233827] transition hover:bg-[#233827] hover:text-[#F5EFE6]"
              aria-label="Anterior"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => scrollByCard("right")}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#233827]/20 bg-[#F5EFE6] text-[#233827] transition hover:bg-[#233827] hover:text-[#F5EFE6]"
              aria-label="Siguiente"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Carrusel horizontal deslizable */}
        <div
          ref={sliderRef}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6 pt-2"
        >
          {BOXES_CATALOGO.map((box, idx) => {
            const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              `Hola DIEX, me interesa el ${box.nombre} (Bs ${box.precioBs}).`
            )}`;

            return (
              <motion.article
                key={box.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                whileHover={{ y: -6 }}
                className="flex w-[310px] shrink-0 snap-start flex-col justify-between rounded-3xl border border-[#233827]/12 p-6 shadow-sm transition-shadow hover:shadow-xl sm:w-[350px]"
                style={{ backgroundColor: box.colorFondo }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#FBF8F3]"
                      style={{ backgroundColor: box.colorAcento }}
                    >
                      {box.badge}
                    </span>
                    <span className="text-xs font-semibold text-[#233827]/70">
                      {box.segmento}
                    </span>
                  </div>

                  <h3 className="font-display mt-5 text-2xl font-semibold text-[#161D17]">
                    {box.nombre}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#233827]/75">
                    {box.subtitulo}
                  </p>

                  <div className="mt-4 flex items-baseline gap-1.5">
                    <span className="font-display text-4xl font-bold text-[#233827]">
                      Bs {box.precioBs}
                    </span>
                    <span className="text-xs text-[#233827]/65">/ unidad</span>
                  </div>

                  <p className="mt-3 rounded-xl bg-[#FBF8F3]/75 p-3 text-xs leading-relaxed text-[#233827]">
                    <strong>Empaque:</strong> {box.empaque}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {box.productos.map((prod) => (
                      <li
                        key={prod}
                        className="flex items-start gap-2 text-xs text-[#161D17]/85"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#233827]" />
                        <span>{prod}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[#233827]/10 pt-4">
                  <div className="mb-4 flex items-center gap-2 text-[11px] font-medium text-[#B86B43]">
                    <QrCode className="h-4 w-4 shrink-0" />
                    <span>{box.incluyeQR}</span>
                  </div>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#233827] py-2.5 text-xs font-semibold text-[#F5EFE6] transition hover:bg-[#B86B43]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Pedir por WhatsApp
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
