import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <main className="px-6 py-10 md:px-12 lg:px-20 bg-slate-100/80">
        <section className="mx-auto max-w-7xl rounded-[32px] bg-white/90 p-8 shadow-2xl shadow-slate-200/70 ring-1 ring-slate-200 md:p-12">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.95fr] lg:items-start">
            <div className="space-y-6">
              <span className="inline-flex rounded-full bg-sky-100 px-4 py-1 text-sm font-semibold text-sky-700">Get in touch</span>
              <div>
                <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">Contact Rabia Blade Studio</h1>
                <p className="mt-4 max-w-xl text-base leading-8 text-slate-600">
                  Have a question or want to book a custom service? Send us a message and our salon team will reply shortly.
                </p>
              </div>

              <div className="space-y-4 rounded-3xl border border-slate-200 bg-slate-50 p-6">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Location</p>
                  <p className="mt-2 text-lg font-medium text-slate-950">Karachi, Pakistan</p>
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Phone</p>
                  <p className="mt-2 text-lg font-medium text-slate-950">+92 300 0000000</p>
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Email</p>
                  <p className="mt-2 text-lg font-medium text-slate-950">rabiasalon@gmail.com</p>
                </div>
              </div>
            </div>

            <div className="rounded-[28px] bg-slate-900/95 p-8 text-white shadow-xl shadow-slate-900/20 ring-1 ring-white/10">
              <h2 className="text-3xl font-semibold">Send a message</h2>
              <p className="mt-3 text-slate-300">Tell us about your appointment and preferred time.</p>

              <form className="mt-8 space-y-4">
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full rounded-3xl border border-slate-700/50 bg-slate-950/90 px-4 py-3 text-white outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
                />
                <input
                  type="email"
                  placeholder="Your email"
                  className="w-full rounded-3xl border border-slate-700/50 bg-slate-950/90 px-4 py-3 text-white outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
                />
                <textarea
                  placeholder="Write your message"
                  rows="5"
                  className="w-full rounded-3xl border border-slate-700/50 bg-slate-950/90 px-4 py-3 text-white outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
                />

                <button className="inline-flex w-full items-center justify-center rounded-3xl bg-sky-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-400">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}