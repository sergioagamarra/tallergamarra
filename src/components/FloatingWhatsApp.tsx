export default function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      
      {/* Tooltip */}
      <div className="hidden rounded-xl bg-white px-4 py-2 text-sm font-medium text-zinc-900 shadow-lg md:block">
        ¿Necesitás ayuda?
      </div>

      {/* Botón */}
      <a
        href="https://wa.me/5493884768087?text=Hola%20quiero%20consultar%20por%20un%20turno"
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
        className="group relative inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] shadow-xl transition hover:scale-105 active:scale-95"
      >
        {/* Efecto pulse */}
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366]/40"></span>

        {/* Ícono WhatsApp */}
        <svg
          viewBox="0 0 24 24"
          className="relative h-8 w-8 fill-white"
        >
          <path d="M20.5 3.5A11.8 11.8 0 0 0 12 .2 11.8 11.8 0 0 0 1.8 17.6L.2 23.8l6.3-1.6A11.8 11.8 0 0 0 12 23.8 11.8 11.8 0 0 0 20.5 3.5ZM12 21.8a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.7.9 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8Zm5.3-7.4c-.3-.2-1.7-.8-2-.9s-.5-.2-.7.2-.8.9-1 1.1-.3.2-.6.1a8 8 0 0 1-2.3-1.4 8.7 8.7 0 0 1-1.6-2c-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5s0-.4 0-.5-.7-1.7-1-2.3-.5-.5-.7-.5h-.6c-.2 0-.5 0-.7.3a3 3 0 0 0-1 2.2 5.2 5.2 0 0 0 1.1 2.8 12 12 0 0 0 4.6 4.2 15.4 15.4 0 0 0 1.5.6 3.6 3.6 0 0 0 1.6.1 2.6 2.6 0 0 0 1.7-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.1-.3-.2-.6-.3Z"/>
        </svg>
      </a>
    </div>
  );
}
