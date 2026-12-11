import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "DIEX Gift Boxes La Paz | Boxes Temáticos & Experiencias Digitales QR",
  description:
    "Cajas de regalo temáticas en empaques reutilizables con productos bolivianos selectos, tarjeta virtual interactiva con código QR y entrega puerta a puerta en La Paz y El Alto.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-BO" className="scroll-smooth">
      <body
        className={`${fraunces.variable} ${jakarta.variable} font-sans bg-[#F8F4E9] text-[#493220] antialiased selection:bg-[#1C4331] selection:text-[#F8F4E9]`}
      >
        {children}
      </body>
    </html>
  );
}
