import { IconMail, IconPhone, IconPin, IconClock } from "@/components/Icons";

export default function Location() {
  return (
    <section id="contacto" className="bg-white text-zinc-950">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex items-center justify-between gap-6 flex-col lg:flex-row">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-widest text-brand">
              CONTACTO
            </p>

            <h3 className="mt-4 text-3xl font-semibold sm:text-4xl">
              Nuestra ubicación y horarios
            </h3>

            <p className="mt-4 text-zinc-700">
              Contactanos para agendar tu turno o consultarnos cualquier duda.
              Te respondemos lo antes posible.
            </p>
          </div>

          <div className="flex gap-3">
            <a
              className="inline-flex items-center justify-center rounded-xl bg-brand px-5 py-3 text-sm font-medium text-white hover:opacity-90"
              href="https://wa.me/5493884768087?text=Hola%20quiero%20consultar%20por%20un%20turno"
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>

            <a
              className="inline-flex items-center justify-center rounded-xl border border-zinc-200 bg-white px-5 py-3 text-sm font-medium text-zinc-950 hover:border-zinc-300"
              href="tel:+541121760897"
            >
              Llamar
            </a>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold tracking-widest text-zinc-700">
              TALLER MECÁNICO EN ALTO COMEDERO SECTOR B6
            </p>

            <ul className="mt-5 space-y-3 text-zinc-800">
              <li className="flex items-start gap-3">
                <IconPin className="mt-0.5 h-5 w-5 text-brand" />
                <span>C. Arroyo Colorado Mza PA1 Lote 14</span>
              </li>
              <li className="flex items-start gap-3">
                <IconPhone className="mt-0.5 h-5 w-5 text-brand" />
                <span>388-4596172</span>
              </li>
              <li className="flex items-start gap-3">
                <IconMail className="mt-0.5 h-5 w-5 text-brand" />
                <span>antoniogamarra032272@gmail.com</span>
              </li>
              <li className="flex items-start gap-3">
                <IconClock className="mt-0.5 h-5 w-5 text-brand" />
                <span>Lun a Vie 8hs a 12hs y 16hs a 20hs - Sáb 9hs a 13hs</span>
              </li>
            </ul>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <a
                className="inline-flex items-center justify-center rounded-xl bg-brand px-5 py-3 text-sm font-medium text-white hover:opacity-90"
                href="https://wa.me/5493884768087?text=Hola%20quiero%20consultar%20por%20un%20turno"
                target="_blank"
                rel="noreferrer"
              >
                Reservar por WhatsApp
              </a>

              <a
                className="inline-flex items-center justify-center rounded-xl border border-zinc-200 bg-white px-5 py-3 text-sm font-medium text-zinc-950 hover:border-zinc-300"
                href="mailto:antoniogamarra032272@gmail.com"
              >
                Enviar email
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm">
            <iframe
              title="Mapa"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3637.6974012962683!2d-65.27202750233344!3d-24.252360121037217!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x941b07004673d837%3A0x80027f3c94c4a19f!2sTaller%20gamarra!5e0!3m2!1ses!2sar!4v1771547397339!5m2!1ses!2sar"
              className="h-[380px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}