import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const formspreeUrl = process.env.FORMSPREE_URL;

    if (!formspreeUrl) {
      return NextResponse.json(
        { error: "Configuración del servidor incompleta" }, 
        { status: 500 }
      );
    }

    
    const response = await fetch(formspreeUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      body: JSON.stringify(body),
    });

    if (response.ok) {
      return NextResponse.json({ success: true });
    }

    return NextResponse.json(
      { error: "Error en el reenvío de datos" }, 
      { status: 400 }
    );
    
  } catch (error) {
    return NextResponse.json(
      { error: "Fallo crítico en el protocolo de envío" }, 
      { status: 500 }
    );
  }
}