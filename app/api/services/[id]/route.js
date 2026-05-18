import connectDB from "@/lib/mongodb";
import Service from "@/models/Service";

// GET single service
export async function GET(req, { params }) {
  await connectDB();
  const service = await Service.findById(params.id);
  return Response.json({ success: true, data: service });
}

// UPDATE service (ONLY ONE PUT)
export async function PUT(req, { params }) {
  try {
    await connectDB();

    const body = await req.json();

    const updatedService = await Service.findByIdAndUpdate(
      params.id,
      body,
      { new: true }
    );

    return Response.json({
      success: true,
      data: updatedService,
    });
  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

// DELETE service
export async function DELETE(req, { params }) {
  try {
    await connectDB();

    await Service.findByIdAndDelete(params.id);

    return Response.json({
      success: true,
      message: "Service deleted successfully",
    });
  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}