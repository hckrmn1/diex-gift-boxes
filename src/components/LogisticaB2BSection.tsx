"use client";

import { useState } from "react";
import { Building2, MapPin, MessageCircle, ShieldCheck, Smartphone } from "lucide-react";
import { WHATSAPP_NUMBER, ZONAS_DELIVERY } from "@/data/diexData";

export default function LogisticaB2BSection() {
  const [empresa, setEmpresa] = useState("");
  const [cantidad, setCantidad] = useState("50 a 100 unidades");
  const [contacto, setContacto] = useState("");

  const handleCotizar = (e: React.FormEvent) => {
    e.preventDefault();
    const texto = `Hola DIEX Gift Boxes, solicito cotización formal para institución:\n- Institución/Empresa: ${empresa}\n- Cantidad estimada: ${cantidad}\n- Contacto: ${contacto}`;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`,
      "_blank"
    );
  };

  return (
    <section id="empresas" className="border-t border-[#1C4331]/10 bg-[#FDFBF5] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Información logística y pagos */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#CD7E31]">
                Comunicación Directa &amp; Cobertura
              </span>
              <h2 className="font-display mt-2 text-3xl font-semibold text-[#493220] sm:text-4xl">
                Pensado para La Paz, El Alto y tus fechas institucionales
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#493220]/80 sm:text-base">
                Atendemos pedidos unitarios para familias (incluso desde el
                exterior) y lotes de 50 a 500 unidades para sindicatos, colegios
                profesionales y empresas.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {ZONAS_DELIVERY.map((z) => (
                <div
                  key={z.zona}
                  className="rounded-2xl border border-[#1C4331]/12 bg-[#F8F4E9] p-4"
                >
                  <MapPin className="h-5 w-5 text-[#CD7E31]" />
                  <p className="mt-2 text-sm font-bold text-[#493220]">
                    {z.zona}
                  </p>
                  <p className="mt-1 text-xs text-[#493220]/75">{z.detalle}</p>
                  <p className="font-display mt-3 text-lg font-bold text-[#1C4331]">
                    {z.tarifa}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-2xl border border-[#1C4331]/12 bg-[#F8F4E9] p-4">
                <Smartphone className="mt-0.5 h-5 w-5 shrink-0 text-[#1C4331]" />
                <div>
                  <p className="text-xs font-bold text-[#493220]">
                    Pago 100% Digital con QR Simple
                  </p>
                  <p className="mt-1 text-xs text-[#493220]/75">
                    BNB, BCP, Banco Unión, Mercantil Santa Cruz y Bisa. 50% de
                    anticipo y 50% contra entrega verificada con foto.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-[#1C4331]/12 bg-[#F8F4E9] p-4">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#1C4331]" />
                <div>
                  <p className="text-xs font-bold text-[#493220]">
                    Garantía de Reposición (3 horas)
                  </p>
                  <p className="mt-1 text-xs text-[#493220]/75">
                    Si algún frasco o botella sufre rotura en el traslado, lo
                    reponemos en máximo 3 horas sin recargo. Factura SIAT o
                    recibo con retención.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Formulario de contacto / cotización B2B */}
          <div className="lg:col-span-5">
            <form
              onSubmit={handleCotizar}
              className="rounded-3xl border border-[#1C4331]/15 bg-[#1C4331] p-6 text-[#F8F4E9] shadow-xl sm:p-8"
            >
              <div className="flex items-center gap-2 text-[#CD7E31]">
                <Building2 className="h-5 w-5" />
                <span className="text-xs font-bold uppercase tracking-widest">
                  Cotización Express Empresas
                </span>
              </div>
              <h3 className="font-display mt-2 text-2xl font-semibold">
                ¿Cotizas para tu sindicato, colegio o empresa?
              </h3>
              <p className="mt-2 text-xs text-[#F8F4E9]/75">
                Te enviamos proforma formal y podemos llevar muestras físicas a
                tu oficina en La Paz.
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#F8F4E9]/85">
                    Institución / Empresa / Sindicato *
                  </label>
                  <input
                    type="text"
                    required
                    value={empresa}
                    onChange={(e) => setEmpresa(e.target.value)}
                    placeholder="Ej. Colegio de Auditores / Sindicato..."
                    className="w-full rounded-xl border border-[#F8F4E9]/20 bg-[#493220]/50 px-3.5 py-2.5 text-sm text-[#F8F4E9] outline-none focus:border-[#CD7E31]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#F8F4E9]/85">
                    Volumen estimado
                  </label>
                  <select
                    value={cantidad}
                    onChange={(e) => setCantidad(e.target.value)}
                    className="w-full rounded-xl border border-[#F8F4E9]/20 bg-[#493220]/50 px-3.5 py-2.5 text-sm text-[#F8F4E9] outline-none focus:border-[#CD7E31]"
                  >
                    <option>20 a 49 unidades</option>
                    <option>50 a 100 unidades</option>
                    <option>101 a 300 unidades</option>
                    <option>Más de 300 unidades</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#F8F4E9]/85">
                    Tu nombre y teléfono / correo *
                  </label>
                  <input
                    type="text"
                    required
                    value={contacto}
                    onChange={(e) => setContacto(e.target.value)}
                    placeholder="Ej. Lic. Ana Pérez - 700..."
                    className="w-full rounded-xl border border-[#F8F4E9]/20 bg-[#493220]/50 px-3.5 py-2.5 text-sm text-[#F8F4E9] outline-none focus:border-[#CD7E31]"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#CD7E31] py-3 text-xs font-bold uppercase tracking-wider text-[#F8F4E9] transition hover:bg-[#F8F4E9] hover:text-[#493220]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Solicitar Proforma por WhatsApp
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
