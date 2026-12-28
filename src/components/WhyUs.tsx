import { IconCheck } from "@/components/Icons";

const reasons = [
  "Atención personalizada",
  "Precios competitivos",
  "Equipamiento moderno",
  "Diagnósticos precisos",
  "Compromiso y experiencia",
  "Garantía de calidad",
];

export default function WhyUs() {
  return (
    <section className="bg-zinc-50 text-zinc-950">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <p className="text-sm font-semibold tracking-widest text-brand">
          ¿POR QUÉ ELEGIRNOS?
        </p>

        <h3 className="mt-4 text-3xl font-semibold sm:text-4xl">
          Somos profesionales dedicados a cuidar tu vehículo como si fuera nuestro
        </h3>

        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="max-w-xl text-zinc-700">
              Transparencia, orden y trabajo prolijo. Te mostramos qué se hace, por
              qué y cuál es la prioridad para que tomes una decisión con confianza.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {reasons.map((t) => (
                <CheckItem key={t} text={t} />
              ))}
            </div>

            <div className="mt-8">
              <a
                href="#contacto"
                className="inline-flex items-center justify-center rounded-xl bg-brand px-6 py-3 font-medium text-white transition hover:opacity-90"
              >
                Pedir presupuesto
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -right-6 -top-6 hidden h-24 w-24 rounded-3xl bg-brand md:block" />
            <div className="absolute -bottom-10 -left-8 hidden h-56 w-56 -skew-x-6 rounded-3xl bg-brand/15 md:block" />

            <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm">
              <div
                className="h-80 bg-cover bg-center"
                style={{ backgroundImage: "url(/whyus.png)" }}
              />
              <div className="border-t border-zinc-200 bg-white p-4">
                <p className="text-sm font-semibold">Trabajo prolijo, sin vueltas</p>
                <p className="mt-1 text-sm text-zinc-600">
                  Te explicamos el diagnóstico y el presupuesto antes de avanzar.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CheckItem({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-sm">
      <IconCheck className="mt-[1px] h-5 w-5 flex-none text-brand" />

      <p className="text-sm font-medium text-zinc-800">
        {text}
      </p>
    </div>
  );
}