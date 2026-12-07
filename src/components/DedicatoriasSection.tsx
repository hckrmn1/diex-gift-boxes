"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, MessageCircle, QrCode, Send } from "lucide-react";
import { BOXES_CATALOGO, DedicatoriaMuestra, WHATSAPP_NUMBER } from "@/data/diexData";

interface DedicatoriasSectionProps {
  onNuevaDedicatoria: (dedicatoria: DedicatoriaMuestra) => void;
}

export default function DedicatoriasSection({
  onNuevaDedicatoria,
}: DedicatoriasSectionProps) {
  const [tipo, setTipo] = useState<"B2C" | "B2B">("B2C");
  const [remitente, setRemitente] = useState("");
  const [destinatario, setDestinatario] = useState("");
  const [box, setBox] = useState(BOXES_CATALOGO[1].nombre);
  const [mensaje, setMensaje] = useState("");
  const [mediaUrl, setMediaUrl] = useState("");
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!remitente.trim() || !destinatario.trim() || !mensaje.trim()) return;

    const nueva: DedicatoriaMuestra = {
      id: `ded-${Date.now()}`,
      tipo,
      remitente: remitente.trim(),
      destinatario: destinatario.trim(),
      box,
      mensaje: mensaje.trim(),
      mediaUrl: mediaUrl.trim() || undefined,
      fecha: new Date().toISOString().slice(0, 10),
      estado: "Pendiente QR",
    };

    onNuevaDedicatoria(nueva);
    setEnviado(true);
    setTimeout(() => setEnviado(false), 5000);
  };

  const waDedicatoria = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hola DIEX, envío mi dedicatoria (${tipo}) para ${destinatario || "mi agasajado"} con el ${box}:\n"${mensaje}"\nDe: ${remitente}`
  )}`;

  return (
    <section id="dedicatorias" className="bg-[#F5EFE6] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Formulario para recibir dedicatorias */}
          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B86B43]">
              Personalización Digital
            </span>
            <h2 className="font-display mt-2 text-3xl font-semibold text-[#161D17] sm:text-4xl">
              Envía tu Dedicatoria para el Código QR
            </h2>
            <p className="mt-2 text-sm text-[#233827]/80">
              Redacta el mensaje que aparecerá cuando escaneen la tarjeta de tu
              box. Nuestro equipo lo vinculará a tu código QR dinámico.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-8 space-y-5 rounded-3xl border border-[#233827]/12 bg-[#FBF8F3] p-6 shadow-sm sm:p-8"
            >
              <div className="flex gap-3">
                {(["B2C", "B2B"] as const).map((t) => (
                  <button
                    type="button"
                    key={t}
                    onClick={() => setTipo(t)}
                    className={`flex-1 rounded-xl border py-2.5 text-xs font-bold transition ${
                      tipo === t
                        ? "border-[#233827] bg-[#233827] text-[#F5EFE6]"
                        : "border-[#233827]/20 text-[#233827]"
                    }`}
                  >
                    {t === "B2C"
                      ? "Personal / Familiar (B2C)"
                      : "Institucional / Sindicato (B2B)"}
                  </button>
                ))}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#233827]">
                    De parte de (Remitente) *
                  </label>
                  <input
                    type="text"
                    required
                    value={remitente}
                    onChange={(e) => setRemitente(e.target.value)}
                    placeholder={
                      tipo === "B2C"
                        ? "Ej. Familia Quispe"
                        : "Ej. Directiva Colegio Médico"
                    }
                    className="w-full rounded-xl border border-[#233827]/20 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#B86B43]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#233827]">
                    Para (Destinatario) *
                  </label>
                  <input
                    type="text"
                    required
                    value={destinatario}
                    onChange={(e) => setDestinatario(e.target.value)}
                    placeholder={
                      tipo === "B2C"
                        ? "Ej. Mamá / Carlos"
                        : "Ej. Afiliados y Colaboradores"
                    }
                    className="w-full rounded-xl border border-[#233827]/20 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#B86B43]"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#233827]">
                    Box elegido
                  </label>
                  <select
                    value={box}
                    onChange={(e) => setBox(e.target.value)}
                    className="w-full rounded-xl border border-[#233827]/20 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#B86B43]"
                  >
                    {BOXES_CATALOGO.map((b) => (
                      <option key={b.id} value={b.nombre}>
                        {b.nombre} (Bs {b.precioBs})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#233827]">
                    Enlace de Video/Audio (opcional)
                  </label>
                  <input
                    type="text"
                    value={mediaUrl}
                    onChange={(e) => setMediaUrl(e.target.value)}
                    placeholder="Ej. Link de Drive, YouTube o nota de voz"
                    className="w-full rounded-xl border border-[#233827]/20 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#B86B43]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#233827]">
                  Mensaje de dedicatoria *
                </label>
                <textarea
                  rows={4}
                  required
                  value={mensaje}
                  onChange={(e) => setMensaje(e.target.value)}
                  placeholder="Escribe aquí tu saludo o reconocimiento..."
                  className="w-full rounded-xl border border-[#233827]/20 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#B86B43]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#233827] px-6 py-3 text-xs font-semibold text-[#F5EFE6] transition hover:bg-[#B86B43]"
                >
                  <Send className="h-4 w-4" />
                  Registrar Dedicatoria
                </button>
                <a
                  href={waDedicatoria}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#233827]/25 px-5 py-3 text-xs font-semibold text-[#233827] transition hover:border-[#233827]"
                >
                  <MessageCircle className="h-4 w-4 text-[#B86B43]" />
                  Enviar también por WhatsApp
                </a>
              </div>

              {enviado && (
                <div className="flex items-center gap-2 rounded-xl bg-[#233827]/10 px-4 py-3 text-xs font-semibold text-[#233827]">
                  <CheckCircle2 className="h-4 w-4 text-[#233827]" />
                  ¡Dedicatoria registrada! Ya está disponible en el panel del
                  administrador para generar su QR.
                </div>
              )}
            </form>
          </div>

          {/* Vista previa en vivo */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <motion.div
              layout
              className="rounded-[2rem] border border-[#233827]/15 bg-[#EFE4D4] p-6 shadow-lg sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-[#233827]/10 pb-4">
                <span className="text-xs font-bold uppercase tracking-widest text-[#B86B43]">
                  Vista previa en vivo
                </span>
                <QrCode className="h-5 w-5 text-[#233827]" />
              </div>

              <div className="mt-6 rounded-2xl bg-[#FBF8F3] p-6 shadow-inner">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#B86B43]">
                  {tipo === "B2C" ? "Para" : "Salutación para"}:{" "}
                  {destinatario || "Tu destinatario"}
                </p>
                <p className="font-display mt-3 text-lg leading-relaxed text-[#233827]">
                  “
                  {mensaje ||
                    "Aquí aparecerá tu mensaje emotivo o reconocimiento institucional cuando escaneen el código QR del box."}
                  ”
                </p>
                {mediaUrl && (
                  <p className="mt-3 rounded-lg bg-[#EFE4D4] px-3 py-1.5 text-[11px] font-medium text-[#233827]">
                    Adjunto multimedia: {mediaUrl}
                  </p>
                )}
                <div className="mt-5 flex items-center justify-between border-t border-[#233827]/10 pt-3 text-xs text-[#233827]/75">
                  <span>{box}</span>
                  <span className="font-semibold">
                    — {remitente || "Remitente"}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
