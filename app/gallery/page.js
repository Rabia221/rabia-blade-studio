import fs from "fs";
import path from "path";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GalleryCard from "@/components/GalleryCard";

function formatTitle(fileName) {
  const nameWithoutExt = fileName.replace(/\.[^/.]+$/, "");
  return nameWithoutExt
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export default function GalleryPage() {
  const galleryPath = path.join(process.cwd(), "public/images/gallery");
  const files = fs
    .readdirSync(galleryPath)
    .filter((file) => /\.(png|jpe?g|jfif|gif|webp|svg)$/i.test(file))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

  const images = files.map((file) => ({
    src: `/images/gallery/${file}`,
    title: formatTitle(file),
  }));

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-50">
        {/* Hero Banner */}
        <section className="relative overflow-hidden bg-gradient-to-r from-slate-950 to-slate-800 px-4 py-20 sm:px-6 sm:py-32">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,white_1px,transparent_1px)] bg-[length:40px_40px]"></div>
          </div>
          
          <div className="relative mx-auto w-full max-w-6xl">
            <div className="inline-flex rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-sm font-semibold text-amber-300 mb-6">
              ✨ Our Work
            </div>
            
            <h1 className="text-4xl font-black leading-tight text-white sm:text-5xl md:text-6xl">
              Our Gallery of
              <span className="block text-amber-400">Premium Cuts</span>
            </h1>
            
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
              Discover our signature haircuts, fade styles, and grooming transformations. Each cut is crafted with precision and expertise.
            </p>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="relative mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {images.map((item, index) => (
              <GalleryCard 
                key={item.src} 
                image={item.src} 
                title={item.title}
                index={index}
              />
            ))}
          </div>

          {images.length === 0 && (
            <div className="py-20 text-center">
              <p className="text-lg text-slate-600">No gallery images yet.</p>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}
