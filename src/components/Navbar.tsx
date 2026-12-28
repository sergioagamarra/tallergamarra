import Image from "next/image";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800 bg-zinc-950/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-3">

        {/* Logo + Nombre */}
        <a href="#inicio" className="flex items-center gap-3">
          
          {/* Logo */}
          <div className="relative h-20 w-30">
            <Image
              src="/logo.png"
              alt="Logo Taller Mecánico"
              fill
              priority
              className="object-contain drop-shadow-md"
            />
          </div>

          {/* Texto */}
          <div className="leading-tight">
            <p className="text-sm font-semibold text-white">
              Taller Mecánico
            </p>
            <p className="text-xs text-zinc-400">
              Reparaciones • Mantenimiento • Diagnóstico
            </p>
          </div>
        </a>

        {/* Links */}
        <nav className="hidden items-center gap-6 text-sm text-zinc-300 md:flex">
          <a className="hover:text-white transition" href="#servicios">
            Servicios
          </a>
          <a className="hover:text-white transition" href="#nosotros">
            Nosotros
          </a>
          <a className="hover:text-white transition" href="#faq">
            Preguntas frecuentes
          </a>
          <a className="hover:text-white transition" href="#contacto">
            Contacto
          </a>
        </nav>

        {/* CTA */}
        <a
          href="#contacto"
          className="rounded-xl bg-brand px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
        >
          Reservar turno
        </a>

      </div>
    </header>
  );
}
