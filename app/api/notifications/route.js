import { sendEmail } from "@/lib/sendEmail";
import { sendWhatsAppMessage } from "@/lib/whatsapp";

export async function POST(req) {
  try {
    const { email, phone, message } = await req.json();

    await sendEmail(email, "Salon Notification", message);

    await sendWhatsAppMessage(phone, message);

    return Response.json({
      success: true,
      message: "Notifications Sent",
    });
  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}