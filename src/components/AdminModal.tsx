"use client";

import { useState } from "react";
import { CheckCircle, Lock, LogOut, QrCode, X } from "lucide-react";
import { DedicatoriaMuestra } from "@/data/diexData";

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  dedicatorias: DedicatoriaMuestra[];
  onMarcarQR: (id: string) => void;
}

export default function AdminModal({
  isOpen,
  onClose,
  dedicatorias,
  onMarcarQR,
}: AdminModalProps) {
  const [usuario, setUsuario] = useState("");
  const [clave, setClave] = useState("");
  const [autenticado, setAutenticado] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (usuario.trim() === "admin" && clave === "diex2026") {
      setAutenticado(true);
      setError("");
    } else {
      setError("Credenciales incorrectas. Acceso solo para personal autorizado.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#161D17]/75 p-4 backdrop-blur-sm">
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#233827]/20 bg-[#FBF8F3] p-6 shadow-2xl sm:p-8">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 rounded-full p-2 text-[#233827]/70 hover:bg-[#233827]/10"
          aria-label="Cerrar"
        >
          <X className="h-5 w-5" />
        </button>

        {!autenticado ? (
          <form onSubmit={handleLogin} className="mx-auto max-w-sm py-4">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#233827] text-[#F5EFE6]">
              <Lock className="h-5 w-5" />
            </div>
            <h3 className="font-display text-center text-2xl font-semibold text-[#161D17]">
              Personal Autorizado
            </h3>
            <p className="mt-1 text-center text-xs text-[#233827]/70">
              Acceso exclusivo para administración de DIEX Gift Boxes y gestión
              de tarjetas QR.
            </p>

            <div className="mt-6 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#233827]">
                  Usuario
                </label>
                <input
                  type="text"
                  required
                  value={usuario}
                  onChange={(e) => setUsuario(e.target.value)}
                  placeholder="admin"
                  className="w-full rounded-xl border border-[#233827]/20 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#B86B43]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#233827]">
                  Contraseña
                </label>
                <input
                  type="password"
                  required
                  value={clave}
                  onChange={(e) => setClave(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-[#233827]/20 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#B86B43]"
                />
              </div>
              {error && (
                <p className="text-xs font-semibold text-red-700">{error}</p>
              )}
              <button
                type="submit"
                className="w-full rounded-full bg-[#233827] py-3 text-xs font-bold uppercase tracking-wider text-[#F5EFE6] transition hover:bg-[#B86B43]"
              >
                Ingresar al Panel
              </button>
              <p className="text-center text-[11px] text-[#233827]/55">
                Demo: usuario <code>admin</code> · clave <code>diex2026</code>
              </p>
            </div>
          </form>
        ) : (
          <div>
            <div className="flex items-center justify-between border-b border-[#233827]/10 pb-4 pr-8">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#B86B43]">
                  Panel Administrador
                </span>
                <h3 className="font-display text-2xl font-semibold text-[#161D17]">
                  Dedicatorias y Tarjetas QR ({dedicatorias.length})
                </h3>
              </div>
              <button
                onClick={() => setAutenticado(false)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#233827]/20 px-3 py-1.5 text-xs font-semibold text-[#233827]"
              >
                <LogOut className="h-3.5 w-3.5" />
                Salir
              </button>
            </div>

            <div className="mt-5 space-y-3">
              {dedicatorias.map((d) => (
                <div
                  key={d.id}
                  className="rounded-2xl border border-[#1C4331]/12 bg-[#F8F4E9] p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#1C4331]">
                      <span className="mr-1.5 rounded bg-[#CD7E31]/20 px-1.5 py-0.5 font-mono text-[10px] text-[#493220]">
                        {d.codigo}
                      </span>
                      [{d.tipo}] {d.remitente} → {d.destinatario}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        d.estado === "QR Generado"
                          ? "bg-[#1C4331] text-[#F8F4E9]"
                          : "bg-[#CD7E31]/25 text-[#493220]"
                      }`}
                    >
                      {d.estado}
                    </span>
                  </div>
                  <p className="mt-2 text-xs italic text-[#493220]/85">
                    “{d.mensaje}”
                  </p>
                  <div className="mt-3 flex items-center justify-between text-[11px] text-[#493220]/70">
                    <span>
                      {d.box} · {d.fecha}
                    </span>
                    {d.estado !== "QR Generado" ? (
                      <button
                        onClick={() => onMarcarQR(d.id)}
                        className="inline-flex items-center gap-1 rounded-full bg-[#CD7E31] px-3 py-1 font-semibold text-[#F8F4E9] hover:bg-[#1C4331]"
                      >
                        <QrCode className="h-3 w-3" />
                        Marcar QR Generado
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-1 font-semibold text-[#1C4331]">
                        <CheckCircle className="h-3.5 w-3.5" />
                        Listo para imprimir
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
