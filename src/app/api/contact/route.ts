import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

type Payload = {
  name: string;
  phone?: string;
  email: string;
  message: string;
};

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Payload;

    if (!body?.name || !body?.email || !body?.message) {
      return NextResponse.json(
        { error: "Faltan datos obligatorios." },
        { status: 400 }
      );
    }

    if (!isValidEmail(body.email)) {
      return NextResponse.json(
        { error: "Email inválido." },
        { status: 400 }
      );
    }

    const to = process.env.CONTACT_TO_EMAIL;
    const from = process.env.CONTACT_FROM_EMAIL;

    if (!to || !from || !process.env.RESEND_API_KEY) {
      return NextResponse.json(
        { error: "Falta configurar el envío de emails (ENV)." },
        { status: 500 }
      );
    }

    const subject = `Consulta landing — ${body.name}`;

    const html = `
      <div style="font-family:Arial,sans-serif;line-height:1.5">
        <h2>Nueva consulta desde la landing</h2>
        <p><b>Nombre:</b> ${escapeHtml(body.name)}</p>
        <p><b>Email:</b> ${escapeHtml(body.email)}</p>
        <p><b>Teléfono:</b> ${escapeHtml(body.phone || "-")}</p>
        <hr />
        <p><b>Mensaje:</b></p>
        <p>${escapeHtml(body.message).replace(/\n/g, "<br/>")}</p>
      </div>
    `;

    await resend.emails.send({
      from,
      to,
      subject,
      replyTo: body.email,
      html,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: "Error al procesar el envío." },
      { status: 500 }
    );
  }
}

function escapeHtml(input: string) {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
