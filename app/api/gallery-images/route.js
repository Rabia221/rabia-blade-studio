import fs from "fs";
import path from "path";

export async function GET() {
  try {
    const galleryPath = path.join(process.cwd(), "public/images/gallery");
    const files = fs.readdirSync(galleryPath);

    const images = files
      .filter((file) => /\.(png|jpe?g|jfif|gif|webp|svg)$/i.test(file))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
      .map((file) => ({
        name: file,
        url: `/images/gallery/${file}`,
      }));

    return Response.json({
      success: true,
      data: images,
    });
  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
