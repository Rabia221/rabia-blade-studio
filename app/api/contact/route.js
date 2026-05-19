import connectDB from "@/lib/mongodb";
import Contact from "@/models/Contact";
import { sendEmail } from "@/lib/sendEmail";

export async function GET() {
  try {
    await connectDB();
    const messages = await Contact.find().sort({ createdAt: -1 });
    return Response.json({ success: true, data: messages });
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

    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return Response.json(
        { success: false, message: "All fields are required" },
        { status: 400 }
      );
    }

    await Contact.create({ name, email, message });

    const emailMessage = `
New Contact Message:
Name: ${name}
Email: ${email}
Message: ${message}
    `;

    await sendEmail(
      process.env.EMAIL_USER,
      "New Contact Message - Rabia Blade Studio",
      emailMessage
    );

    return Response.json({
      success: true,
      message: "Message sent successfully! We will get back to you soon.",
    });
  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
