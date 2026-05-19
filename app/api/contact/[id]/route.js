import connectDB from "@/lib/mongodb";
import Contact from "@/models/Contact";

export async function DELETE(req, { params }) {
  try {
    await connectDB();
    const { id } = await params;
    const deletedMessage = await Contact.findByIdAndDelete(id);
    if (!deletedMessage) {
      return Response.json(
        { success: false, message: "Message not found" },
        { status: 404 }
      );
    }
    return Response.json({ success: true, message: "Message deleted" });
  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
