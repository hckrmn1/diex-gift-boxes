"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Box,
  Clock,
  Gift,
  MapPin,
  Package,
  PhoneCall,
  QrCode,
  ShieldCheck,
  Smartphone,
} from "lucide-react";

const PILARES_BRANDING = [
  {
    titulo: "Empaques Reutilizables con Identidad",
    descripcion:
      "Jabas artesanales de madera, cajas kraft con visor panorámico y tote bags de tocuyo estampadas. Cero plásticos desechables.",
    icono: Package,
    badge: "Branding Paquetes",
  },
  {
    titulo: "Experiencia Digital en tu Teléfono",
    descripcion:
      "Cada tarjeta impresa integra un código único y un QR dinámico que abre una dedicatoria animada con audio o video desde cualquier celular.",
    icono: Smartphone,
    badge: "Branding Telefonía & QR",
  },
  {
    titulo: "Atención Directa y Pedidos desde el Exterior",
    descripcion:
      "Coordina por telefonía o WhatsApp desde Bolivia, España, EE.UU. o Argentina. Pagos digitales con QR Simple y seguimiento fotográfico.",
    icono: PhoneCall,
    badge: "Contacto Directo",
  },
];

const PASOS_DIEX = [
  {
    paso: "01",
    titulo: "Elige el Box Temático",
    detalle:
      "Selecciona entre opciones desde Bs 60 hasta Bs 150 o solicita lotes corporativos personalizados.",
    icono: Gift,
  },
  {
    paso: "02",
    titulo: "Genera tu Código y QR Animado",
    detalle:
      "Escribe tu dedicatoria y adjunta audio o video. Vinculamos tu mensaje a un código único DIEX y su QR.",
    icono: QrCode,
  },
  {
    paso: "03",
    titulo: "Empaque y Entrega en La Paz / El Alto",
    detalle:
      "Preparamos el paquete con viruta protectora, lazo de marca y lo entregamos puerta a puerta con garantía.",
    icono: Box,
  },
];

export default function InformacionSection() {
  return (
    <section
      id="informacion"
      className="border-b border-[#1C4331]/10 bg-[#FDFBF5] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Ilustración de Branding: Paquete + Teléfono + QR */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-[2rem] border border-[#1C4331]/15 bg-[#F8F4E9] p-5 shadow-xl">
              <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-2xl bg-[#F8F4E9]">
                <Image
                  src="/branding-pack-phone.jpg"
                  alt="Branding DIEX: Caja artesanal de madera con productos bolivianos, smartphone con dedicatoria animada y tarjeta QR"
                  fill
                  className="object-contain"
                />
              </div>

              {/* Badges flotantes de Paquetes & Telefonía */}
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2.5 rounded-xl border border-[#1C4331]/12 bg-[#FDFBF5] p-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1C4331] text-[#F8F4E9]">
                    <Package className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-[#493220]">
                      Caja Física
                    </p>
                    <p className="text-[10px] text-[#493220]/70">
                      Jaba, Kraft o Tote
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl border border-[#CD7E31]/25 bg-[#FDFBF5] p-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#CD7E31] text-[#F8F4E9]">
                    <Smartphone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-[#493220]">
                      Saludo Móvil
                    </p>
                    <p className="text-[10px] text-[#493220]/70">
                      Código + QR Animado
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Información institucional y pilares */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#CD7E31]">
                <Package className="h-4 w-4" />
                Información DIEX · Físico &amp; Digital
              </span>
              <h2 className="font-display mt-2 text-3xl font-semibold text-[#493220] sm:text-4xl">
                Unimos el regalo artesanal con la emoción digital en tu celular
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#493220]/80 sm:text-base">
                En <strong>DIEX Gift Boxes La Paz</strong> transformamos el
                canastón tradicional en una experiencia memorable. Combinamos
                productos bolivianos de origen (café de Caranavi, miel de los
                valles, chocolates El Ceibo y vinos de altura) con{" "}
                <strong>tarjetas interactivas escaneables por QR</strong>.
              </p>
            </div>

            <div className="space-y-3">
              {PILARES_BRANDING.map((pilar) => {
                const Icono = pilar.icono;
                return (
                  <div
                    key={pilar.titulo}
                    className="flex items-start gap-4 rounded-2xl border border-[#1C4331]/12 bg-[#F8F4E9] p-4 transition hover:border-[#CD7E31]/45"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1C4331] text-[#F8F4E9] shadow-sm">
                      <Icono className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-bold text-[#493220]">
                          {pilar.titulo}
                        </h3>
                        <span className="rounded-full bg-[#CD7E31]/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#CD7E31]">
                          {pilar.badge}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#493220]/75">
                        {pilar.descripcion}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Datos rápidos de información */}
            <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
              <div className="flex items-center gap-2.5 rounded-xl border border-[#1C4331]/10 bg-[#F8F4E9] px-3.5 py-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#CD7E31]" />
                <div className="text-xs">
                  <p className="font-bold text-[#493220]">Cobertura</p>
                  <p className="text-[#493220]/70">La Paz y El Alto</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl border border-[#1C4331]/10 bg-[#F8F4E9] px-3.5 py-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#CD7E31]" />
                <div className="text-xs">
                  <p className="font-bold text-[#493220]">Horarios</p>
                  <p className="text-[#493220]/70">Lun – Sáb · 08:30–20:00</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl border border-[#1C4331]/10 bg-[#F8F4E9] px-3.5 py-2.5">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#CD7E31]" />
                <div className="text-xs">
                  <p className="font-bold text-[#493220]">Respaldo</p>
                  <p className="text-[#493220]/70">Factura SIAT &amp; QR Simple</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Flujo rápido en 3 pasos */}
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {PASOS_DIEX.map((item) => {
            const Icono = item.icono;
            return (
              <div
                key={item.paso}
                className="relative rounded-2xl border border-[#1C4331]/12 bg-[#F8F4E9] p-5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1C4331]/10 text-[#1C4331]">
                    <Icono className="h-5 w-5" />
                  </div>
                  <span className="font-display text-2xl font-bold text-[#CD7E31]/45">
                    {item.paso}
                  </span>
                </div>
                <h3 className="font-display mt-3 text-lg font-semibold text-[#493220]">
                  {item.titulo}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#493220]/75">
                  {item.detalle}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
