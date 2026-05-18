"use client";

import { useState } from "react";

export default function BookingForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    service: "",
  });
  const [status, setStatus] = useState({ success: "", error: "", submitting: false });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setStatus({ ...status, error: "", success: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ success: "", error: "", submitting: true });

    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Booking failed.");

      setStatus({ success: "Booking successful! We will contact you soon.", error: "", submitting: false });
      setForm({ name: "", phone: "", date: "", time: "", service: "" });
    } catch (error) {
      setStatus({ success: "", error: error.message || "Something went wrong.", submitting: false });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Full Name"
          className="rounded-3xl border border-slate-700/50 bg-slate-950/90 px-4 py-3 text-white outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
          required
        />
        <input
          type="tel"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="Phone Number"
          className="rounded-3xl border border-slate-700/50 bg-slate-950/90 px-4 py-3 text-white outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
          required
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          className="rounded-3xl border border-slate-700/50 bg-slate-950/90 px-4 py-3 text-white outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
          required
        />
        <input
          type="time"
          name="time"
          value={form.time}
          onChange={handleChange}
          className="rounded-3xl border border-slate-700/50 bg-slate-950/90 px-4 py-3 text-white outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
          required
        />
      </div>

      <select
        name="service"
        value={form.service}
        onChange={handleChange}
        className="w-full rounded-3xl border border-slate-700/50 bg-slate-950/90 px-4 py-3 text-white outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
        required
      >
        <option value="" disabled>
          Select Service
        </option>
        <option value="Fade Cut">Fade Cut</option>
        <option value="Hair Styling">Hair Styling</option>
        <option value="Beard Trim">Beard Trim</option>
        <option value="Hair Color">Hair Color</option>
      </select>

      {status.error ? (
        <p className="rounded-3xl bg-rose-500/10 px-4 py-3 text-sm text-rose-600 ring-1 ring-rose-500/20">{status.error}</p>
      ) : null}

      {status.success ? (
        <p className="rounded-3xl bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 ring-1 ring-emerald-500/20">{status.success}</p>
      ) : null}

      <button
        type="submit"
        disabled={status.submitting}
        className="inline-flex w-full items-center justify-center rounded-3xl bg-sky-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:bg-slate-600"
      >
        {status.submitting ? "Booking..." : "Book Now"}
      </button>
    </form>
  );
}
