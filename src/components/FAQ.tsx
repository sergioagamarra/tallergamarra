"use client";

import { useState } from "react";
import { IconChevronDown } from "@/components/Icons";

const faqs = [
  {
    q: "¿Cómo saco un turno?",
    a: "Podés pedir tu turno directamente por WhatsApp o llamando al número de contacto. Coordinamos el día y horario que mejor se adapte a tu agenda.",
  },
  {
    q: "¿Hacen diagnóstico sin compromiso?",
    a: "Sí. Revisamos el vehículo y te explicamos el problema antes de avanzar con cualquier trabajo.",
  },
  {
    q: "¿Qué formas de pago aceptan?",
    a: "Aceptamos efectivo, transferencias y otros medios de pago según disponibilidad. Podés consultarnos antes de acercarte.",
  },
  {
    q: "¿Hacen mantenimiento preventivo?",
    a: "Sí, realizamos trabajos de mantenimiento y revisiones mecánicas para prevenir fallas y mantener el vehículo en buen estado.",
  },
  {
    q: "¿Dónde están ubicados?",
    a: "Estamos ubicados en Alto Comedero, sector B6. La dirección completa está en la sección de contacto y ubicación.",
  },
  {
    q: "¿La garantía está incluida?",
    a: "La garantía depende del trabajo realizado. Siempre te informamos eso antes de comenzar con la reparación.",
  },
];

const leftColumn = [faqs[0], faqs[1], faqs[2]];
const rightColumn = [faqs[3], faqs[4], faqs[5]];

export default function FAQ() {
  const [openItem, setOpenItem] = useState<string | null>(faqs[0].q);

  function toggleItem(question: string) {
    setOpenItem((prev) => (prev === question ? null : question));
  }

  return (
    <section
      id="faq"
      className="relative isolate overflow-hidden border-y border-zinc-800"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url(/faq-bg.png)" }}
      />
      <div className="absolute inset-0 bg-zinc-950/85" />
      <div className="absolute -left-24 top-0 h-full w-72 -skew-x-12 bg-brand/20" />

      <div className="relative mx-auto max-w-6xl px-4 py-16">
        <p className="text-sm font-semibold tracking-widest text-brand">
          PREGUNTAS FRECUENTES
        </p>

        <h3 className="mt-4 text-3xl font-semibold sm:text-4xl">
          Resolvemos tus dudas más comunes
        </h3>

        <p className="mt-4 max-w-2xl text-zinc-300">
          Información útil para que puedas consultarnos con más tranquilidad.
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-2 md:items-start">
          <div className="flex flex-col gap-4">
            {leftColumn.map((item) => (
              <FaqItem
                key={item.q}
                question={item.q}
                answer={item.a}
                isOpen={openItem === item.q}
                onToggle={() => toggleItem(item.q)}
              />
            ))}
          </div>

          <div className="flex flex-col gap-4">
            {rightColumn.map((item) => (
              <FaqItem
                key={item.q}
                question={item.q}
                answer={item.a}
                isOpen={openItem === item.q}
                onToggle={() => toggleItem(item.q)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FaqItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className={[
        "overflow-hidden border backdrop-blur transition-all duration-300 ease-in-out",
        "rounded-lg",
        isOpen
          ? "border-brand/60 bg-zinc-950/65 shadow-[0_10px_30px_rgba(0,0,0,0.18)]"
          : "border-zinc-800 bg-zinc-950/45 hover:border-zinc-700",
      ].join(" ")}
    >
      <button
        type="button"
        onClick={onToggle}
        className={[
          "flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-300",
          isOpen ? "bg-brand text-white" : "text-zinc-100",
        ].join(" ")}
        aria-expanded={isOpen}
      >
        <span className="pr-3 text-base font-medium leading-snug">
          {question}
        </span>

        <IconChevronDown
          className={[
            "h-5 w-5 flex-none transition-transform duration-300 ease-in-out",
            isOpen ? "rotate-180 text-white" : "text-brand",
          ].join(" ")}
        />
      </button>

      <div
        className={[
          "grid transition-all duration-500 ease-in-out",
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        ].join(" ")}
      >
        <div className="overflow-hidden">
          <div
            className={[
              "px-5 text-sm leading-relaxed text-zinc-300 transition-all duration-500 ease-in-out",
              isOpen ? "pb-5 pt-4 opacity-100" : "pb-0 pt-0 opacity-0",
            ].join(" ")}
          >
            {answer}
          </div>
        </div>
      </div>
    </div>
  );
}