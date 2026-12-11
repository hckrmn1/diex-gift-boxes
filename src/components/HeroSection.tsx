"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Package, QrCode, Smartphone, Sparkles, Truck } from "lucide-react";
import { useRef } from "react";

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const yImage = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const yCard = useTransform(scrollYProgress, [0, 1], [0, -40]);

  return (
    <section
      id="inicio"
      ref={ref}
      className="relative overflow-hidden border-b border-[#1C4331]/10 bg-[#F8F4E9] pt-10 pb-20 lg:pt-16 lg:pb-28"
    >
      {/* Textura sutil de fondo */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#CD7E31]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-[#1C4331]/10 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="lg:col-span-7"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#CD7E31]/35 bg-[#FDFBF5] px-4 py-1.5 text-xs font-semibold tracking-wide text-[#CD7E31]">
            <Sparkles className="h-3.5 w-3.5" />
            LA PAZ &amp; EL ALTO · BOXES TEMÁTICOS &amp; EXPERIENCIAS QR
          </div>

          <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-[#493220] sm:text-5xl lg:text-6xl">
            Adiós al canastón genérico.{" "}
            <span className="italic text-[#CD7E31]">Regala distinción</span> con
            alma paceña.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#493220]/80 sm:text-lg">
            Cajas de madera tipo jaba, cartón kraft con visor panorámico y{" "}
            <em>tote bags</em> reutilizables con productos bolivianos selectos
            y marcas tradicionales. Cada box incluye una{" "}
            <strong className="font-semibold text-[#1C4331]">
              tarjeta virtual animada con código único y QR
            </strong>{" "}
            y entrega directa puerta a puerta.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#catalogo"
              className="inline-flex items-center gap-2 rounded-full bg-[#1C4331] px-6 py-3.5 text-sm font-semibold text-[#F8F4E9] shadow-md transition-all hover:bg-[#CD7E31]"
            >
              <Package className="h-4 w-4" />
              Explorar Boxes (desde Bs 60)
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#tarjetas-qr"
              className="inline-flex items-center gap-2 rounded-full border border-[#1C4331]/25 bg-[#FDFBF5] px-6 py-3.5 text-sm font-semibold text-[#1C4331] transition-all hover:border-[#1C4331]"
            >
              <QrCode className="h-4 w-4 text-[#CD7E31]" />
              Ver Ejemplos QR Animados
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#1C4331]/10 pt-6 text-xs sm:text-sm">
            <div>
              <span className="font-display block text-xl font-bold text-[#1C4331] sm:text-2xl">
                Bs 60 – 150
              </span>
              <span className="text-[#493220]/70">Escalas claras de catálogo</span>
            </div>
            <div>
              <span className="font-display block text-xl font-bold text-[#1C4331] sm:text-2xl">
                50 – 500 u.
              </span>
              <span className="text-[#493220]/70">Lotes Empresas &amp; Sindicatos</span>
            </div>
            <div>
              <span className="font-display block text-xl font-bold text-[#1C4331] sm:text-2xl">
                QR Simple
              </span>
              <span className="text-[#493220]/70">50% anticipo · Entrega 3h</span>
            </div>
          </div>
        </motion.div>

        {/* Composición visual con movimiento parallax */}
        <div className="relative lg:col-span-5">
          <motion.div
            style={{ y: yImage }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative mx-auto aspect-[4/4.4] max-w-md overflow-hidden rounded-[2rem] border border-[#1C4331]/15 bg-[#EFE6D5] p-5 shadow-2xl"
          >
            <div className="relative h-full w-full overflow-hidden rounded-2xl bg-[#F8F4E9] flex items-center justify-center">
              <Image
                src="/logo-diex.jpg"
                alt="DIEX Gift Boxes La Paz"
                fill
                className="object-contain p-4"
                priority
              />
            </div>
          </motion.div>

          <motion.div
            style={{ y: yCard }}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="absolute -bottom-6 -left-2 sm:-left-6 max-w-[250px] rounded-2xl border border-[#1C4331]/15 bg-[#FDFBF5]/95 p-4 shadow-xl backdrop-blur"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1C4331] text-[#F8F4E9]">
                <Truck className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#493220]">
                  Delivery Zonificado
                </p>
                <p className="text-[11px] text-[#493220]/75">
                  Centro Bs 15 · Sur/El Alto Bs 25
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.7 }}
            className="absolute -top-4 -right-2 sm:-right-4 rounded-2xl border border-[#CD7E31]/30 bg-[#FDFBF5]/95 px-3.5 py-2.5 shadow-lg backdrop-blur"
          >
            <div className="flex items-center gap-2">
              <Smartphone className="h-4 w-4 text-[#CD7E31]" />
              <span className="text-[11px] font-bold text-[#1C4331]">
                QR + Código Animado
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
