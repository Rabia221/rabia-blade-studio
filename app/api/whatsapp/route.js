import { sendWhatsAppMessage } from "@/lib/whatsapp";

export async function POST(req) {
  try {
    const { phone, message } = await req.json();

    await sendWhatsAppMessage(phone, message);

    return Response.json({
      success: true,
      message: "WhatsApp sent",
    });
  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}