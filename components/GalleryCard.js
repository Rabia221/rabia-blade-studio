export default function GalleryCard({ image, title }) {
  return (
    <div className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white shadow-md transition-all duration-300 hover:shadow-2xl hover:border-amber-400/50">
      <div className="relative h-64 overflow-hidden bg-slate-900">
        <img
          src={image}
          alt={title || "Gallery image"}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
    </div>
  );
}
