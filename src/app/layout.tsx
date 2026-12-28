import "./globals.css";
import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Taller Gamarra — Servicio rápido y confiable",
  description:
    "Mecánica general, diagnóstico, frenos, tren delantero y mantenimiento. Turnos por WhatsApp o formulario.",
  icons: [{ rel: "icon", url: "/icon.svg" }],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${montserrat.variable}`}
    >
      <body className="font-sans">{children}</body>
    </html>
  );
}