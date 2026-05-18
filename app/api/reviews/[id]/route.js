import connectDB from "@/lib/mongodb";
import Review from "@/models/Review";

export async function DELETE(req, { params }) {
  try {
    await connectDB();

    const deletedReview = await Review.findByIdAndDelete(params.id);

    if (!deletedReview) {
      return Response.json(
        { success: false, message: "Review not found" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      message: "Review deleted",
    });
  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
