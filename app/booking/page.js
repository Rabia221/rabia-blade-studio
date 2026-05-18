import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookingForm from "@/components/BookingForm";

export default function BookingPage() {
  return (
    <>
      <Navbar />

      <main className="px-6 py-10 md:px-12 lg:px-20 bg-slate-100/80">
        <section className="mx-auto max-w-7xl rounded-[32px] bg-white/90 p-8 shadow-2xl shadow-slate-200/70 ring-1 ring-slate-200 md:p-12">
          <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-center">
            <div className="space-y-6">
              <span className="inline-flex rounded-full bg-sky-100 px-4 py-1 text-sm font-semibold text-sky-700">Premium Salon Booking</span>
              <div>
                <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">Reserve your appointment with ease.</h1>
                <p className="mt-4 max-w-xl text-base leading-8 text-slate-600">
                  Choose your service, preferred date, and time. Our expert stylists are ready to welcome you for a fresh haircut, styling, or grooming session.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-sm font-medium text-slate-500">Service quality</p>
                  <p className="mt-2 text-lg font-semibold text-slate-950">Relaxing salon experience</p>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-sm font-medium text-slate-500">Confirmed booking</p>
                  <p className="mt-2 text-lg font-semibold text-slate-950">Fast response and follow-up</p>
                </div>
              </div>
            </div>

            <div className="rounded-[28px] bg-slate-900/95 p-8 text-white shadow-xl shadow-slate-900/20 ring-1 ring-white/10">
              <h2 className="text-3xl font-semibold">Book your appointment</h2>
              <p className="mt-3 text-slate-300">Fill out the details below and get ready for a fresh look.</p>

              <div className="mt-8">
                <BookingForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}