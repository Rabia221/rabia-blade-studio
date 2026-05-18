import Image from "next/image";

export default function GalleryCard({ image, title, index }) {
  return (
    <div className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white shadow-md transition-all duration-300 hover:shadow-2xl hover:border-amber-400/50">
      <div className="relative h-64 overflow-hidden bg-slate-900">
        <Image
          src={image}
          alt={title || "Gallery image"}
          width={900}
          height={600}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          priority={index < 4}
        />
        
      </div>
    </div>
  );
}
