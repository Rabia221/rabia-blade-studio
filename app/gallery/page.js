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

      <main className="min-h-screen bg-slate-950 text-white">
        <section className="relative overflow-hidden bg-gradient-to-r from-slate-950 via-slate-900 to-slate-800 px-4 py-20 sm:px-6 sm:py-28">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,white_1px,transparent_1px)] bg-[length:40px_40px]" />
          </div>

          <div className="relative mx-auto w-full max-w-6xl">
            <div className="inline-flex rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-sm font-semibold text-amber-300 mb-6">
              Gallery Showcase
            </div>

            <h1 className="text-4xl font-black leading-tight text-white sm:text-5xl md:text-6xl">
              Stunning transformations,
              <span className="block text-amber-400">crafted to impress.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
              Explore our portfolio of premium cuts, fades, and styling work. Every client receives a tailored experience and a refined finish.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="/booking"
                className="inline-flex rounded-full bg-amber-400 px-6 py-3 text-sm font-bold text-slate-950 shadow-lg transition hover:bg-amber-300"
              >
                Book Your Session
              </a>
              <a
                href="/services"
                className="inline-flex rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                View Services
              </a>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {images.map((item, index) => (
              <GalleryCard key={item.src} image={item.src} title={item.title} index={index} />
            ))}
          </div>

          {images.length === 0 && (
            <div className="py-20 text-center">
              <p className="text-lg text-slate-400">No gallery images are currently available.</p>
            </div>
          )}
        </section>

        <section className="mx-auto w-full max-w-6xl px-4 pb-20 sm:px-6">
          <div className="rounded-[32px] border border-slate-800 bg-slate-900/95 p-10 shadow-2xl ring-1 ring-white/10">
            <div className="grid gap-6 md:grid-cols-3">
              {[
                { label: "Premium Styling", value: "Every session feels high-end." },
                { label: "Real Results", value: "Clients leave with confidence." },
                { label: "Trusted Studio", value: "Hundreds of premium transformations." },
              ].map((item) => (
                <div key={item.label} className="rounded-3xl bg-slate-950/80 p-6">
                  <p className="text-xl font-bold text-white">{item.label}</p>
                  <p className="mt-3 text-sm text-slate-400">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
