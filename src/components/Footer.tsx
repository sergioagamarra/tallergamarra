import { IconLink, IconMail, IconPhone, IconPin } from "@/components/Icons";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative isolate overflow-hidden border-t border-zinc-800">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url(/footer-bg.jpg)" }}
      />
      <div className="absolute inset-0 bg-zinc-950/85" />
      <div className="absolute -left-24 top-0 h-full w-72 -skew-x-12 bg-brand/20" />

      <div className="relative mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="text-lg font-semibold text-white">Taller Gamarra</p>

            <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-300">
              Mecánica para autos particulares y utilitarios en Alto Comedero,
              con atención personalizada, presupuesto previo y trabajo honesto.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-zinc-200">
              <li className="flex items-start gap-3">
                <IconPhone className="mt-0.5 h-5 w-5 text-brand" />
                <span>+54 388 4596172</span>
              </li>

              <li className="flex items-start gap-3">
                <IconPin className="mt-0.5 h-5 w-5 text-brand" />
                <span>C. Arroyo Colorado Mza PA1 Lote 14, Alto Comedero</span>
              </li>

              <li className="flex items-start gap-3">
                <IconMail className="mt-0.5 h-5 w-5 text-brand" />
                <span>antoniogamarra032272@gmail.com</span>
              </li>
            </ul>

            <p className="mt-6 text-sm text-zinc-400">
              © {year} Taller Gamarra • Todos los derechos reservados
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">Secciones</p>

            <ul className="mt-4 space-y-2 text-sm text-zinc-300">
              <li>
                <a className="transition hover:text-white" href="#inicio">
                  Inicio
                </a>
              </li>
              <li>
                <a className="transition hover:text-white" href="#nosotros">
                  Nosotros
                </a>
              </li>
              <li>
                <a className="transition hover:text-white" href="#servicios">
                  Servicios
                </a>
              </li>
              <li>
                <a className="transition hover:text-white" href="#faq">
                  Preguntas frecuentes
                </a>
              </li>
              <li>
                <a className="transition hover:text-white" href="#contacto">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">Accesos rápidos</p>

            <ul className="mt-4 space-y-2 text-sm text-zinc-300">
              <li className="flex items-center gap-2">
                <IconLink className="h-4 w-4 text-brand" />
                <a
                  className="transition hover:text-white"
                  href="https://wa.me/543885181297?text=Hola%20quiero%20consultar%20por%20un%20turno."
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp
                </a>
              </li>

              <li className="flex items-center gap-2">
                <IconLink className="h-4 w-4 text-brand" />
                <a className="transition hover:text-white" href="#servicios">
                  Ver servicios
                </a>
              </li>

              <li className="flex items-center gap-2">
                <IconLink className="h-4 w-4 text-brand" />
                <a className="transition hover:text-white" href="#faq">
                  Consultas frecuentes
                </a>
              </li>

              <li className="flex items-center gap-2">
                <IconLink className="h-4 w-4 text-brand" />
                <a className="transition hover:text-white" href="#contacto">
                  Cómo llegar
                </a>
              </li>
            </ul>

            <a
              href="#contacto"
              className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-brand px-5 py-3 text-sm font-medium text-white transition hover:opacity-90"
            >
              Contactar ahora
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}