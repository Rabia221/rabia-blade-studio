import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main className="bg-slate-950 text-white">
        <Hero />

        <section className="mx-auto w-full max-w-6xl space-y-12 px-4 py-16 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-[32px] bg-slate-900/95 p-10 shadow-2xl ring-1 ring-white/10">
              <span className="inline-flex rounded-full bg-amber-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-amber-300">
                Luxury Experience
              </span>
              <h2 className="mt-6 text-4xl font-black tracking-tight text-white">
                A premium salon experience built for confidence and style.
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                Rabia Blade Studio offers luxury cuts, expert styling, and a welcoming atmosphere. From everyday grooming to polished event looks, every service is crafted to make you look and feel your best.
              </p>

              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6">
                  <p className="text-sm uppercase tracking-[0.3em] text-amber-300">Fast Booking</p>
                  <p className="mt-3 text-lg font-semibold text-white">Reserve your slot in seconds.</p>
                </div>
                <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6">
                  <p className="text-sm uppercase tracking-[0.3em] text-amber-300">Expert Stylists</p>
                  <p className="mt-3 text-lg font-semibold text-white">Stylists trained for premium results.</p>
                </div>
              </div>
            </div>

            <div className="rounded-[32px] bg-gradient-to-br from-amber-400/10 to-slate-900/80 p-10 shadow-2xl ring-1 ring-amber-400/10">
              <h3 className="text-lg font-semibold uppercase tracking-[0.3em] text-amber-200">Signature Services</h3>
              <p className="mt-4 text-lg leading-8 text-slate-100">
                Choose from our curated grooming packages designed for modern clients who want precision and luxury.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-4 rounded-3xl bg-slate-950/80 p-4 shadow-inner ring-1 ring-white/5">
                  <span className="mt-1 inline-flex h-3 w-3 rounded-full bg-amber-400" />
                  <p className="text-sm text-slate-200">Precision haircuts & fades</p>
                </div>
                <div className="flex items-start gap-4 rounded-3xl bg-slate-950/80 p-4 shadow-inner ring-1 ring-white/5">
                  <span className="mt-1 inline-flex h-3 w-3 rounded-full bg-amber-400" />
                  <p className="text-sm text-slate-200">Luxury beard sculpting</p>
                </div>
                <div className="flex items-start gap-4 rounded-3xl bg-slate-950/80 p-4 shadow-inner ring-1 ring-white/5">
                  <span className="mt-1 inline-flex h-3 w-3 rounded-full bg-amber-400" />
                  <p className="text-sm text-slate-200">Color treatments & styling</p>
                </div>
                <div className="flex items-start gap-4 rounded-3xl bg-slate-950/80 p-4 shadow-inner ring-1 ring-white/5">
                  <span className="mt-1 inline-flex h-3 w-3 rounded-full bg-amber-400" />
                  <p className="text-sm text-slate-200">Personalized grooming consultations</p>
                </div>
              </div>

              <a href="/services" className="mt-8 inline-flex rounded-full bg-white px-8 py-4 text-sm font-bold text-slate-950 transition hover:bg-slate-100">
                View All Services
              </a>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="rounded-[32px] bg-slate-900/95 p-10 shadow-2xl ring-1 ring-white/10">
            <div className="grid gap-8 lg:grid-cols-3">
              <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-8 text-center">
                <p className="text-4xl font-black text-amber-400">500+</p>
                <p className="mt-3 text-sm uppercase tracking-[0.3em] text-slate-400">Loved by clients</p>
              </div>
              <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-8 text-center">
                <p className="text-4xl font-black text-amber-400">4.9★</p>
                <p className="mt-3 text-sm uppercase tracking-[0.3em] text-slate-400">Top rated</p>
              </div>
              <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-8 text-center">
                <p className="text-4xl font-black text-amber-400">8+ barbers</p>
                <p className="mt-3 text-sm uppercase tracking-[0.3em] text-slate-400">Experienced team</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}