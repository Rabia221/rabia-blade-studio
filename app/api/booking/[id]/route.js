import connectDB from "@/lib/mongodb";
import Booking from "@/models/Booking";

export async function PATCH(req, { params }) {
  try {
    await connectDB();

    const { status } = await req.json();

    const updatedBooking = await Booking.findByIdAndUpdate(
      params.id,
      { status },
      { new: true }
    );

    if (!updatedBooking) {
      return Response.json(
        { success: false, message: "Booking not found" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      message: "Booking status updated",
      data: updatedBooking,
    });
  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

export async function DELETE(req, { params }) {
  try {
    await connectDB();

    const deletedBooking = await Booking.findByIdAndDelete(params.id);

    if (!deletedBooking) {
      return Response.json(
        { success: false, message: "Booking not found" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      message: "Booking deleted",
    });
  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
