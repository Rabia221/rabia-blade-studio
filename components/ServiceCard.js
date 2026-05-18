import Image from "next/image";

export default function ServiceCard({ service }) {
  const imageSrc = service?.image || "/images/services/service-default.svg";
  const formattedPrice =
    typeof service?.price === "number"
      ? service.price.toLocaleString("en-PK")
      : service?.price || "N/A";

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
      <div className="relative h-48 overflow-hidden bg-slate-100">
        <Image
          src={imageSrc}
          alt={service?.name || "Service image"}
          width={900}
          height={600}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute top-3 right-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-900 shadow">Rs {formattedPrice}</div>
      </div>

      <div className="space-y-3 p-5">
        <h3 className="text-lg font-semibold text-slate-900">
          {service?.name || "Service"}
        </h3>

        <p className="text-sm leading-6 text-slate-600">
          {service?.description || "Premium salon service for your next look."}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <a href="/booking" className="rounded-full bg-amber-400 px-4 py-2 text-sm font-bold text-slate-900 shadow hover:bg-amber-300">Book</a>
          <span className="text-sm font-medium text-slate-500">{service?.duration || "30m"}</span>
        </div>
      </div>
    </article>
  );
}
