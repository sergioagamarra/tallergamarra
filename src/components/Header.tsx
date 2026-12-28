export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800 bg-zinc-950/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-brand/15 ring-1 ring-brand/30" />
          <div>
            <p className="text-sm font-semibold leading-none">Taller Mecánico</p>
            <p className="text-xs text-zinc-400">Mecánica • Diagnóstico • Mantenimiento</p>
          </div>
        </div>

        <nav className="hidden items-center gap-6 text-sm text-zinc-300 sm:flex">
          <a className="hover:text-white" href="#servicios">
            Servicios
          </a>
          <a className="hover:text-white" href="#opiniones">
            Opiniones
          </a>
          <a className="hover:text-white" href="#contacto">
            Contacto
          </a>
        </nav>

        <a
          href="https://wa.me/549XXXXXXXXXX?text=Hola%20quiero%20consultar%20por%20un%20turno%20para%20mi%20auto."
          target="_blank"
          rel="noreferrer"
          className="rounded-xl bg-brand px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
        >
          WhatsApp
        </a>
      </div>
    </header>
  );
}
