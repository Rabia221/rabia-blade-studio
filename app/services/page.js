"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceCard from "@/components/ServiceCard";

const fallbackServiceImages = [
  "/images/services/fade-cut.svg",
  "/images/services/beard-style.svg",
  "/images/services/hair-color.svg",
];

export default function ServicesPage() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchServices = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await fetch("/api/services", { cache: "no-store" });
        const data = await res.json();

        if (!res.ok || !data?.success) {
          throw new Error(data?.message || "Unable to load services.");
        }

        setServices(Array.isArray(data.data) ? data.data : []);
      } catch (fetchError) {
        setError(fetchError.message || "Unable to load services.");
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  const normalizeImageUrl = (url) => {
    if (!url) return "";
    return url.startsWith("/") ? url : `/${url}`;
  };

  const servicesWithFallbackImages = services.map((service, index) => ({
    ...service,
    image: normalizeImageUrl(service?.image) || fallbackServiceImages[index % fallbackServiceImages.length],
  }));

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50">
        <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
          <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 to-slate-800 shadow-2xl ring-1 ring-slate-700">
            <div className="grid items-center gap-8 p-8 md:grid-cols-2 md:p-12">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-3 rounded-full bg-amber-400/10 px-4 py-2 text-sm font-semibold text-amber-300 ring-1 ring-amber-400/20">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  <span>Premium Services</span>
                </div>

                <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl md:text-6xl">
                  Signature grooming for a confident you
                </h1>

                <p className="max-w-xl text-lg text-slate-300">
                  From luxury haircuts to personalized styling and beard care, our salon services are designed to deliver exceptional results every time.
                </p>

                <div className="flex flex-wrap gap-3">
                  <a href="/booking" className="rounded-full bg-amber-400 px-6 py-3 text-sm font-bold text-slate-900 shadow hover:bg-amber-300">Book Now</a>
                  <a href="#services" className="rounded-full border border-white/10 px-6 py-3 text-sm font-semibold text-white/90 hover:bg-white/5">Browse Services</a>
                </div>
              </div>

              <div className="relative flex items-center justify-center">
                <div className="absolute inset-0 rounded-3xl bg-white/5 blur-2xl" />
                <Image
                  src="/images/services-banner.svg"
                  alt="Salon services banner"
                  width={1200}
                  height={800}
                  className="relative h-64 w-full max-w-md rounded-3xl object-cover shadow-2xl"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
          <div className="grid gap-6 rounded-3xl bg-white p-8 shadow-2xl ring-1 ring-slate-200 sm:grid-cols-3">
            {[
              { title: "Fast Appointments", description: "Book your preferred time quickly and easily." },
              { title: "Professional Stylists", description: "Experienced experts for every haircut and grooming need." },
              { title: "Premium Results", description: "Consistent, polished finishes for every style." },
            ].map((item) => (
              <div key={item.title} className="space-y-3 rounded-3xl border border-slate-200 bg-slate-50 p-6">
                <p className="text-2xl font-black text-amber-500">{item.title}</p>
                <p className="text-sm leading-6 text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="services" className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6">
          {loading ? (
            <p className="rounded-2xl bg-white p-6 text-center text-slate-600 shadow-sm ring-1 ring-slate-200">
              Loading services...
            </p>
          ) : error ? (
            <p className="rounded-2xl bg-red-50 p-6 text-center text-red-700 shadow-sm ring-1 ring-red-200">
              {error}
            </p>
          ) : servicesWithFallbackImages.length === 0 ? (
            <p className="rounded-2xl bg-white p-6 text-center text-slate-600 shadow-sm ring-1 ring-slate-200">
              No services added yet. Add one from admin panel.
            </p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {servicesWithFallbackImages.map((service, index) => (
                <ServiceCard
                  key={service?._id || `${service?.name}-${service?.price}-${index}`}
                  service={service}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}
