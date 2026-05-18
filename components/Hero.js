"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Hero() {
  const [images, setImages] = useState([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGalleryImages = async () => {
      try {
        const res = await fetch("/api/gallery-images");
        const data = await res.json();
        if (data?.success && Array.isArray(data.data)) {
          setImages(data.data.slice(0, 5)); // Use first 5 images
        }
      } catch (error) {
        console.error("Failed to load gallery images:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchGalleryImages();
  }, []);

  useEffect(() => {
    if (images.length === 0) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [images]);

  const goToPrev = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const currentImage = images[currentImageIndex]?.url || "/images/hero-barber.jpg";

  return (
    <>
      {/* Main Hero Section */}
      <section className="relative min-h-[90vh] overflow-hidden bg-black text-white">
        
        {/* Background with Overlay */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-black/40 z-10" />
          {!loading && (
            <Image
              src={currentImage}
              alt="Hero Background"
              fill
              className="object-cover scale-105 transition-all duration-1000"
              priority
            />
          )}
        </div>

        {/* Floating Glow Elements */}
        <div className="absolute top-20 left-10 h-72 w-72 rounded-full bg-amber-400/20 blur-3xl animate-pulse" />
        <div className="absolute bottom-10 right-10 h-72 w-72 rounded-full bg-pink-500/10 blur-3xl animate-pulse" />
        <div className="absolute top-1/2 right-20 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />

        {/* Content */}
        <div className="relative z-20 mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-2">

          {/* LEFT: Text Content */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-white/5 px-5 py-2 backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400"></span>
              </span>
              <span className="text-xs tracking-[0.3em] text-amber-300 font-semibold">PREMIUM BARBER STUDIO</span>
            </div>

            <div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight tracking-tight">
                Sharp Cuts.
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-300">
                  Bold Style.
                </span>
              </h1>
              <p className="text-2xl text-amber-300 font-semibold mt-2">Real Confidence.</p>
            </div>

            <p className="text-lg text-slate-300 max-w-xl leading-relaxed">
              Experience premium grooming with expert barbers. Precision fades, classic trims, beard styling, and luxury hair care designed to elevate your personal style.
            </p>

            {/* Stats */}
            <div className="flex gap-8 pt-4">
              <div>
                <p className="text-3xl font-black text-amber-400">500+</p>
                <p className="text-sm text-slate-400">Happy Clients</p>
              </div>
              <div>
                <p className="text-3xl font-black text-amber-400">8+</p>
                <p className="text-sm text-slate-400">Expert Barbers</p>
              </div>
              <div>
                <p className="text-3xl font-black text-amber-400">4.9★</p>
                <p className="text-sm text-slate-400">Rating</p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-6">
              <Link
                href="/booking"
                className="group rounded-full bg-gradient-to-r from-amber-400 to-amber-500 px-8 py-4 font-bold text-black shadow-lg shadow-amber-500/40 transition hover:shadow-xl hover:scale-105"
              >
                Book Appointment
              </Link>

              <Link
                href="/services"
                className="rounded-full border-2 border-amber-400/50 px-8 py-4 font-bold text-amber-300 hover:bg-amber-400/10 transition"
              >
                Explore Services
              </Link>
            </div>
          </div>

          {/* RIGHT: Image Carousel */}
          <div className="relative group">
            <div className="relative h-96 md:h-[500px] overflow-hidden rounded-3xl shadow-2xl border border-amber-400/20">
              {loading ? (
                <div className="absolute inset-0 bg-slate-800 flex items-center justify-center">
                  <div className="animate-spin h-8 w-8 border-4 border-amber-400 border-t-transparent rounded-full"></div>
                </div>
              ) : (
                <>
                  <Image
                    src={currentImage}
                    alt="Gallery carousel"
                    fill
                    className="object-cover transition-opacity duration-500"
                  />
                  
                  {/* Carousel Controls */}
                  {images.length > 1 && (
                    <>
                      <button
                        onClick={goToPrev}
                        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 rounded-full bg-black/50 p-3 text-white hover:bg-black/80 transition backdrop-blur"
                      >
                        ←
                      </button>
                      <button
                        onClick={goToNext}
                        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 rounded-full bg-black/50 p-3 text-white hover:bg-black/80 transition backdrop-blur"
                      >
                        →
                      </button>

                      {/* Dots Indicator */}
                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex gap-2">
                        {images.map((_, idx) => (
                          <button
                            key={idx}
                            onClick={() => setCurrentImageIndex(idx)}
                            className={`h-2 rounded-full transition ${
                              idx === currentImageIndex
                                ? "w-8 bg-amber-400"
                                : "w-2 bg-white/50 hover:bg-white"
                            }`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </>
              )}
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-6 -right-6 h-24 w-24 rounded-full bg-amber-400/20 blur-2xl" />
            <div className="absolute -bottom-6 -left-6 h-24 w-24 rounded-full bg-pink-500/20 blur-2xl" />
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="relative bg-gradient-to-b from-slate-950 to-slate-900 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 md:grid-cols-2 items-center">
            
            {/* Video */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl h-96 bg-black">
              <video
                width="100%"
                height="100%"
                src="https://videos.pexels.com/video-files/7754473/7754473-hd_1080_1920_30fps.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>

            {/* Video Content */}
            <div className="space-y-6">
              <div className="inline-flex rounded-full bg-amber-400/10 px-4 py-2 text-sm font-semibold text-amber-300 ring-1 ring-amber-400/20">
                ▶ Watch Our Story
              </div>

              <h2 className="text-4xl md:text-5xl font-black text-white">
                Why Barbers Choose 
                <span className="text-amber-400"> Rabia's Studio</span>
              </h2>

              <p className="text-lg text-slate-300 leading-relaxed">
                We combine traditional barbing techniques with modern grooming innovation. Our expert barbers are trained in the latest styles and committed to delivering exceptional service.
              </p>

              <ul className="space-y-3">
                {[
                  "Premium products & tools",
                  "Expert trained barbers",
                  "Clean & hygienic environment",
                  "Personalized styling advice"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-slate-300">
                    <span className="h-2 w-2 rounded-full bg-amber-400"></span>
                    {item}
                  </li>
                ))}
              </ul>

              <Link
                href="/about"
                className="inline-block rounded-full bg-amber-400 px-8 py-3 font-bold text-black hover:bg-amber-300 transition"
              >
                Learn More About Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Teaser */}
      <section className="relative bg-black px-6 py-16">
        <div className="mx-auto max-w-6xl text-center space-y-8">
          <h2 className="text-4xl font-black text-white">What Our Clients Say</h2>
          
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { text: "Best haircut in the city! Always precise & professional.", author: "Ahmed Khan" },
              { text: "The barbers really know their craft. Highly recommend!", author: "Fahad Ali" },
              { text: "Great atmosphere, amazing service. Will definitely come back.", author: "Hassan Raza" }
            ].map((testimonial, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-amber-400/20 bg-slate-900/50 p-6 backdrop-blur"
              >
                <p className="text-amber-400 mb-4">★★★★★</p>
                <p className="text-slate-300 italic">&quot;{testimonial.text}&quot;</p>
                <p className="text-amber-400 font-semibold mt-4">— {testimonial.author}</p>
              </div>
            ))}
          </div>

          <Link
            href="/reviews"
            className="inline-block text-amber-400 hover:text-amber-300 font-semibold underline"
          >
            See all reviews →
          </Link>
        </div>
      </section>
    </>
  );
}