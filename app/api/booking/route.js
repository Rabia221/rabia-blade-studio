import connectDB from "@/lib/mongodb";
import Booking from "@/models/Booking";
import { sendEmail } from "@/lib/sendEmail";
import { sendWhatsAppMessage } from "@/lib/whatsapp";

export async function GET() {
  try {
    await connectDB();

    const bookings = await Booking.find().sort({ createdAt: -1 });

    return Response.json({
      success: true,
      data: bookings,
    });
  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

export async function POST(req) {
  try {
    await connectDB();

    const data = await req.json();

    const booking = await Booking.create(data);

    const message = `
New Booking:
Name: ${data.name}
Service: ${data.service}
Date: ${data.date}
Time: ${data.time}
Phone: ${data.phone}
    `;

    await sendEmail(
      process.env.EMAIL_USER,
      "New Booking",
      message
    );

    await sendWhatsAppMessage(data.phone, message);

    return Response.json({
      success: true,
      message: "Booking Created",
      data: booking,
    });
  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}