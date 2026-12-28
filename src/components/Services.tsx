import {
  IconWrench,
  IconShield,
  IconWheel,
  IconGear,
  IconDisc,
  IconShock,
} from "@/components/Icons";

const services = [
  {
    title: "Tren delantero",
    desc: "Reparación para mejorar dirección, estabilidad y desgaste de cubiertas.",
    icon: IconWrench,
  },
  {
    title: "Suspensión",
    desc: "Control y reparación para lograr un manejo más firme, seguro y confortable.",
    icon: IconShock,
  },
  {
    title: "Alineado y balanceado",
    desc: "Corrección del andar del vehículo para evitar vibraciones y desgaste irregular.",
    icon: IconWheel,
  },
  {
    title: "Frenos y embrague",
    desc: "Control, ajuste y reparación para garantizar seguridad y funcionamiento.",
    icon: IconDisc,
  },
  {
    title: "Correa de distribución",
    desc: "Cambio preventivo para evitar daños mayores en el motor.",
    icon: IconGear,
  },
  {
    title: "Cambio de rulemanes",
    desc: "Reemplazo de rulemanes desgastados para eliminar ruidos y vibraciones.",
    icon: IconShield,
  },
];

export default function Services() {
  return (
    <section
      id="servicios"
      className="relative isolate overflow-hidden border-y border-zinc-800"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url(/services-bg.png)" }}
      />
      <div className="absolute inset-0 bg-zinc-950/85" />
      <div className="absolute -left-24 top-0 h-full w-72 -skew-x-12 bg-brand/20" />

      <div className="relative mx-auto max-w-6xl px-4 py-16">
        <p className="text-sm font-semibold tracking-widest text-brand">
          SERVICIOS
        </p>

        <h3 className="mt-4 text-3xl font-semibold sm:text-4xl">
          Servicios mecánicos para el cuidado de tu vehículo
        </h3>

        <p className="mt-4 max-w-2xl text-zinc-300">
          Trabajos de mecánica orientados al mantenimiento, seguridad y correcto
          funcionamiento del auto.
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const SIcon = s.icon;

            return (
              <div
                key={s.title}
                className="h-full rounded-3xl border border-zinc-800 bg-zinc-950/50 p-6 backdrop-blur transition hover:border-zinc-700"
              >
                <div className="flex h-full items-start gap-4">
                  <span className="inline-flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-brand text-white shadow-lg shadow-orange-500/20">
                    <SIcon className="h-6 w-6" />
                  </span>

                  <div className="flex h-full flex-1 flex-col">
                    <div>
                      <h4 className="text-lg font-semibold text-zinc-100">
                        {s.title}
                      </h4>

                      <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                        {s.desc}
                      </p>
                    </div>

                    <div className="mt-4 flex justify-end pt-2">
                      <a
                        href="#contacto"
                        className="text-sm font-medium text-brand transition hover:opacity-90"
                      >
                        Consultar →
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}