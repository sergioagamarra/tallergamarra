export default function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden border-b border-zinc-800">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url(/hero.png)" }}
      />
      <div className="absolute inset-0 bg-zinc-950/80" />
      <div className="absolute -left-24 top-0 h-full w-72 -skew-x-12 bg-brand/20" />

      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:py-28">
        <p className="text-sm font-semibold tracking-widest text-zinc-200">
          TU TALLER DE <span className="text-brand">CONFIANZA</span>
        </p>

        <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-6xl">
          Mecánica ligera, tren delantero y suspensión{" "}
          <span className="block text-brand">para el cuidado de tu vehículo</span>
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-200 sm:text-lg">
          Trabajamos en frenos, embrague, alineado y balanceado, correa de distribución
          y más. Te brindamos atención personalizada, diagnóstico claro y presupuesto
          antes de avanzar.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href="#contacto"
            className="inline-flex items-center justify-center rounded-xl bg-brand px-6 py-3 font-medium text-white shadow-lg shadow-orange-500/10 transition hover:opacity-90"
          >
            Reservá tu turno
          </a>

          <a
            href="https://wa.me/5493884768087?text=Hola%20quiero%20consultar%20por%20un%20turno."
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-xl border border-zinc-700 bg-zinc-950/40 px-6 py-3 font-medium text-zinc-100 transition hover:border-zinc-500"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}