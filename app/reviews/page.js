"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ReviewCard from "@/components/ReviewCard";

export default function ReviewsPage() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await fetch("/api/reviews", { cache: "no-store" });
        const data = await res.json();

        if (!res.ok || !data?.success) {
          throw new Error(data?.message || "Unable to load reviews.");
        }

        setReviews(Array.isArray(data.data) ? data.data : []);
      } catch (fetchError) {
        setError(fetchError.message || "Unable to load reviews.");
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50">
        <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
          <div className="grid items-center gap-8 overflow-hidden rounded-3xl bg-slate-900 p-8 md:grid-cols-2 md:p-10">
            <div className="space-y-4">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-300">
                Client Feedback
              </p>
              <h1 className="text-3xl font-black text-white sm:text-4xl">
                What our clients say after every visit
              </h1>
              <p className="text-slate-300">
                Honest experiences from customers who trusted Rabia Blade Studio for their signature look.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {[
                  { label: "Average Rating", value: "4.9★" },
                  { label: "Client Satisfaction", value: "98%" },
                  { label: "Repeat Visits", value: "75%" },
                ].map((item) => (
                  <div key={item.label} className="rounded-3xl bg-slate-950/80 p-4 text-center">
                    <p className="text-xl font-bold text-amber-400">{item.value}</p>
                    <p className="mt-2 text-sm text-slate-400">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <Image
              src="/images/reviews-banner.svg"
              alt="Happy clients banner"
              width={1200}
              height={800}
              className="h-64 w-full rounded-2xl object-cover"
            />
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6">
          {loading ? (
            <p className="rounded-2xl bg-white p-6 text-center text-slate-600 shadow-sm ring-1 ring-slate-200">
              Loading reviews...
            </p>
          ) : error ? (
            <p className="rounded-2xl bg-red-50 p-6 text-center text-red-700 shadow-sm ring-1 ring-red-200">
              {error}
            </p>
          ) : reviews.length === 0 ? (
            <p className="rounded-2xl bg-white p-6 text-center text-slate-600 shadow-sm ring-1 ring-slate-200">
              No reviews available yet.
            </p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {reviews.map((review, index) => (
                <ReviewCard
                  key={review?._id || `${review?.name}-${review?.comment}-${index}`}
                  review={review}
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
