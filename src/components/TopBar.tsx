import { IconClock, IconPhone, IconPin } from "@/components/Icons";

export default function TopBar() {
  return (
    <div className="hidden border-b border-zinc-800 bg-zinc-950/80 sm:block">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2 text-sm text-zinc-300">
        <div className="flex items-center gap-5">
          <span className="inline-flex items-center gap-2">
            <IconPin className="h-4 w-4 text-brand" />
            C. Arroyo Colorado Mza PA1 Lote 14, Sector B6 (Alto Comedero)
          </span>

          <span className="hidden items-center gap-2 md:inline-flex">
            <IconClock className="h-4 w-4 text-brand" />
            Lun a Vie 8hs a 12hs y 16hs a 20hs - Sáb 9hs a 13hs
          </span>
        </div>

        <a className="inline-flex items-center gap-2 hover:text-white" href="tel:+543884768087">
          <IconPhone className="h-4 w-4 text-brand" />
          +54-388-4768087
        </a>
      </div>
    </div>
  );
}
