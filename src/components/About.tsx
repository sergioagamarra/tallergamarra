import { IconUser, IconShield, IconWrench } from "@/components/Icons";

const aboutItems = [
  {
    title: "Atención personalizada",
    desc: "Trabajamos directamente con cada cliente, sin intermediarios.",
    icon: IconUser,
  },
  {
    title: "Presupuesto previo",
    desc: "Te explicamos el trabajo necesario antes de avanzar.",
    icon: IconShield,
  },
  {
    title: "Taller familiar",
    desc: "Precios justos, trato honesto y compromiso en cada reparación.",
    icon: IconWrench,
  },
];

export default function About() {
  return (
    <section id="nosotros" className="bg-white text-zinc-950">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <p className="text-sm font-semibold tracking-widest text-brand">
          QUIÉNES SOMOS
        </p>

        <h2 className="mt-4 max-w-4xl text-3xl font-semibold leading-tight sm:text-4xl">
          Taller Gamarra, mecánica con trato directo y trabajo honesto
        </h2>

        <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-700 sm:text-lg">
          Somos un taller familiar fundado por Antonio Gamarra, con más de 30
          años de experiencia atendiendo autos particulares y utilitarios,
          siempre con atención personalizada, presupuesto previo y precios
          justos.
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {aboutItems.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="h-full rounded-2xl border border-zinc-200 bg-white p-8 text-center shadow-sm transition hover:shadow-md"
              >
                <div className="flex h-full flex-col items-center">
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                    <Icon className="h-8 w-8" />
                  </span>

                  <h3 className="mt-5 text-lg font-semibold text-zinc-900">
                    {item.title}
                  </h3>

                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-zinc-700">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
