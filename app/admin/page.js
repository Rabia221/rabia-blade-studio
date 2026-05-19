"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminPage() {
  const router = useRouter();
  const [bookings, setBookings] = useState([]);
  const [services, setServices] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [activeTab, setActiveTab] = useState("overview");
  const [galleryImages, setGalleryImages] = useState([]);
  const [showGalleryPicker, setShowGalleryPicker] = useState(false);
  const [editingServiceId, setEditingServiceId] = useState(null);
  const [serviceForm, setServiceForm] = useState({
    name: "",
    price: "",
    description: "",
    image: "",
  });

  async function fetchAdminData() {
    try {
      setLoading(true);
      setError("");

      const [bookingRes, serviceRes, reviewRes, galleryRes, messagesRes] = await Promise.all([
        fetch("/api/booking", { cache: "no-store" }),
        fetch("/api/services", { cache: "no-store" }),
        fetch("/api/reviews", { cache: "no-store" }),
        fetch("/api/gallery-images", { cache: "no-store" }),
        fetch("/api/contact", { cache: "no-store" }),
      ]);

      const [bookingData, serviceData, reviewData, galleryData, messagesData] = await Promise.all([
        bookingRes.json(),
        serviceRes.json(),
        reviewRes.json(),
        galleryRes.json(),
        messagesRes.json(),
      ]);

      if (!bookingRes.ok || !serviceRes.ok || !reviewRes.ok || !galleryRes.ok || !messagesRes.ok) {
        throw new Error("Failed to load admin panel data.");
      }

      setBookings(Array.isArray(bookingData.data) ? bookingData.data : []);
      setServices(Array.isArray(serviceData.data) ? serviceData.data : []);
      setReviews(Array.isArray(reviewData.data) ? reviewData.data : []);
      setMessages(Array.isArray(messagesData.data) ? messagesData.data : []);
      setGalleryImages(Array.isArray(galleryData.data) ? galleryData.data : []);
    } catch (fetchError) {
      setError(fetchError.message || "Unable to load admin panel.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchAdminData();
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    window.localStorage.removeItem("isAdmin");
    router.push("/login");
  };

  const normalizeImageUrl = (url) => {
    if (!url) return "";
    return url.startsWith("/") ? url : `/${url}`;
  };

  const handleServiceInputChange = (e) => {
    const value = e.target.name === "image" ? normalizeImageUrl(e.target.value) : e.target.value;
    setServiceForm({ ...serviceForm, [e.target.name]: value });
  };

  const addService = async (e) => {
    e.preventDefault();

    try {
      setError("");
      setSuccess("");

      const payload = {
        ...serviceForm,
        price: Number(serviceForm.price),
        image: normalizeImageUrl(serviceForm.image),
      };

      const method = editingServiceId ? "PUT" : "POST";
      const url = editingServiceId
        ? `/api/services/${editingServiceId}`
        : "/api/services";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to save service.");
      }

      setSuccess(
        editingServiceId
          ? "Service updated successfully."
          : "Service added successfully."
      );
      setServiceForm({
        name: "",
        price: "",
        description: "",
        image: "",
      });
      setEditingServiceId(null);
      setShowGalleryPicker(false);
      await fetchAdminData();
    } catch (actionError) {
      setError(actionError.message || "Failed to save service.");
    }
  };

  const updateBookingStatus = async (id, status) => {
    try {
      setError("");
      setSuccess("");

      const res = await fetch(`/api/booking/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to update booking status.");
      }

      setSuccess("Booking status updated.");
      fetchAdminData();
    } catch (actionError) {
      setError(actionError.message || "Failed to update booking status.");
    }
  };

  const deleteBooking = async (id) => {
    try {
      setError("");
      setSuccess("");

      const res = await fetch(`/api/booking/${id}`, { method: "DELETE" });
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to delete booking.");
      }

      setSuccess("Booking deleted.");
      fetchAdminData();
    } catch (actionError) {
      setError(actionError.message || "Failed to delete booking.");
    }
  };

  const deleteService = async (id) => {
    try {
      setError("");
      setSuccess("");

      const res = await fetch(`/api/services/${id}`, { method: "DELETE" });
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to delete service.");
      }

      setSuccess("Service deleted.");
      await fetchAdminData();
    } catch (actionError) {
      setError(actionError.message || "Failed to delete service.");
    }
  };
  const editService = (service) => {
    setEditingServiceId(service._id);
    setServiceForm({
      name: service.name,
      price: service.price.toString(),
      description: service.description,
      image: normalizeImageUrl(service.image),
    });
    setActiveTab("services");
    window.scrollTo(0, 0);
  };

  const cancelEdit = () => {
    setEditingServiceId(null);
    setServiceForm({
      name: "",
      price: "",
      description: "",
      image: "",
    });
    setShowGalleryPicker(false);
  };

  const deleteMessage = async (id) => {
    try {
      setError("");
      setSuccess("");

      const res = await fetch(`/api/contact/${id}`, { method: "DELETE" });
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to delete message.");
      }

      setSuccess("Message deleted.");
      fetchAdminData();
    } catch (actionError) {
      setError(actionError.message || "Failed to delete message.");
    }
  };

  const deleteReview = async (id) => {
    try {
      setError("");
      setSuccess("");

      const res = await fetch(`/api/reviews/${id}`, { method: "DELETE" });
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to delete review.");
      }

      setSuccess("Review deleted.");
      fetchAdminData();
    } catch (actionError) {
      setError(actionError.message || "Failed to delete review.");
    }
  };

  const pendingCount = bookings.filter(
    (booking) => booking.status?.toLowerCase() === "pending"
  ).length;

  return (
    <main className="min-h-screen bg-slate-100 p-4 sm:p-6">
      <div className="mx-auto w-full max-w-6xl rounded-3xl bg-white p-6 shadow-lg ring-1 ring-slate-200 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-3xl font-black text-slate-900">Admin Panel</h1>
            <p className="mt-1 text-sm text-slate-600">
              Manage bookings, services, reviews, and messages.
            </p>
          </div>
          <button
            type="button"
            onClick={logout}
            className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Logout
          </button>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {["overview", "bookings", "services", "reviews", "messages"].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`rounded-full px-4 py-2 text-sm font-semibold capitalize transition ${
                activeTab === tab
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {error ? (
          <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </p>
        ) : null}

        {success ? (
          <p className="mt-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            {success}
          </p>
        ) : null}

        {loading ? (
          <p className="mt-8 rounded-xl bg-slate-50 px-4 py-6 text-center text-slate-600">
            Loading admin data...
          </p>
        ) : null}

        {!loading && activeTab === "overview" ? (
          <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <StatCard label="Total Bookings" value={bookings.length} />
            <StatCard label="Pending Bookings" value={pendingCount} />
            <StatCard label="Total Services" value={services.length} />
            <StatCard label="Total Reviews" value={reviews.length} />
            <StatCard label="Total Messages" value={messages.length} />
          </section>
        ) : null}

        {!loading && activeTab === "bookings" ? (
          <section className="mt-8 overflow-x-auto">
            <table className="min-w-full overflow-hidden rounded-xl border border-slate-200">
              <thead className="bg-slate-900 text-left text-xs uppercase tracking-wide text-slate-200">
                <tr>
                  <th className="px-4 py-3">Client</th>
                  <th className="px-4 py-3">Service</th>
                  <th className="px-4 py-3">Schedule</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white text-sm text-slate-700">
                {bookings.length === 0 ? (
                  <tr>
                    <td className="px-4 py-4 text-center text-slate-500" colSpan={5}>
                      No bookings found.
                    </td>
                  </tr>
                ) : (
                  bookings.map((booking) => (
                    <tr key={booking._id}>
                      <td className="px-4 py-3">
                        <p className="font-semibold text-slate-900">{booking.name}</p>
                        <p className="text-xs text-slate-500">{booking.phone}</p>
                      </td>
                      <td className="px-4 py-3">{booking.service}</td>
                      <td className="px-4 py-3">
                        {booking.date} at {booking.time}
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={booking.status || "Pending"}
                          onChange={(e) =>
                            updateBookingStatus(booking._id, e.target.value)
                          }
                          className="rounded-lg border border-slate-300 px-2 py-1 text-xs"
                        >
                          <option>Pending</option>
                          <option>Confirmed</option>
                          <option>Completed</option>
                          <option>Cancelled</option>
                        </select>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() => deleteBooking(booking._id)}
                          className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-red-500"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </section>
        ) : null}

        {!loading && activeTab === "services" ? (
          <section className="mt-8 grid gap-6 lg:grid-cols-2">
            <form
              onSubmit={addService}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900">
                  {editingServiceId ? "Edit Service" : "Add New Service"}
                </h2>
                {editingServiceId && (
                  <button
                    type="button"
                    onClick={cancelEdit}
                    className="text-sm text-slate-500 hover:text-slate-700"
                  >
                    ✕ Cancel
                  </button>
                )}
              </div>
              <div className="mt-4 space-y-3">
                <input
                  name="name"
                  placeholder="Service name"
                  value={serviceForm.name}
                  onChange={handleServiceInputChange}
                  required
                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-slate-900"
                />
                <input
                  name="price"
                  type="number"
                  min="0"
                  placeholder="Price in PKR"
                  value={serviceForm.price}
                  onChange={handleServiceInputChange}
                  required
                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-slate-900"
                />
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label className="text-sm font-medium text-slate-700">
                      Select Image from Gallery
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowGalleryPicker(!showGalleryPicker)}
                      className="text-xs text-blue-600 hover:underline"
                    >
                      {showGalleryPicker ? "Hide" : "Show"} Gallery
                    </button>
                  </div>
                  {showGalleryPicker && (
                    <div className="mb-3 max-h-48 overflow-y-auto rounded-lg border border-slate-300 bg-white p-2">
                      <div className="grid grid-cols-3 gap-2">
                        {galleryImages.map((img) => (
                          <button
                            key={img.name}
                            type="button"
                            onClick={() => {
                              setServiceForm({
                                ...serviceForm,
                                image: img.url,
                              });
                              setShowGalleryPicker(false);
                            }}
                            className={`rounded-lg border-2 p-1 transition ${
                              serviceForm.image === img.url
                                ? "border-blue-500 bg-blue-50"
                                : "border-slate-200 hover:border-slate-400"
                            }`}
                          >
                            <img
                              src={img.url}
                              alt={img.name}
                              className="h-16 w-full rounded object-cover"
                            />
                            <p className="mt-1 truncate text-xs text-slate-600">
                              {img.name}
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  {serviceForm.image && (
                    <div className="mb-3 rounded-lg bg-white p-2">
                      <p className="text-xs text-slate-600 mb-1">
                        Selected: {serviceForm.image.split("/").pop()}
                      </p>
                      <img
                        src={serviceForm.image}
                        alt="Selected"
                        className="h-24 w-full rounded object-cover"
                      />
                    </div>
                  )}
                </div>
                <textarea
                  name="description"
                  placeholder="Service description"
                  value={serviceForm.description}
                  onChange={handleServiceInputChange}
                  rows={4}
                  required
                  className="w-full resize-none rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-slate-900"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  {editingServiceId ? "Update Service" : "Add Service"}
                </button>
              </div>
            </form>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <h2 className="text-lg font-bold text-slate-900">Current Services</h2>
              <div className="mt-4 space-y-3">
                {services.length === 0 ? (
                  <p className="text-sm text-slate-500">No services added yet.</p>
                ) : (
                  services.map((service) => (
                    <div
                      key={service._id}
                      className="rounded-xl border border-slate-200 p-3"
                    >
                      {service.image && (
                        <img
                          src={service.image}
                          alt={service.name}
                          className="mb-2 h-20 w-full rounded-lg object-cover"
                        />
                      )}
                      <p className="font-semibold text-slate-900">{service.name}</p>
                      <p className="text-xs text-slate-600">Rs {service.price}</p>
                      <p className="mt-1 text-xs text-slate-600">
                        {service.description.substring(0, 50)}...
                      </p>
                      <div className="mt-2 flex gap-2">
                        <button
                          type="button"
                          onClick={() => editService(service)}
                          className="flex-1 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-500"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteService(service._id)}
                          className="flex-1 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-red-500"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </section>
        ) : null}

        {!loading && activeTab === "reviews" ? (
          <section className="mt-8 space-y-3">
            {reviews.length === 0 ? (
              <p className="rounded-xl bg-slate-50 px-4 py-4 text-sm text-slate-500">
                No reviews available.
              </p>
            ) : (
              reviews.map((review) => (
                <div
                  key={review._id}
                  className="flex items-start justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4"
                >
                  <div>
                    <p className="font-semibold text-slate-900">{review.name}</p>
                    <p className="text-sm text-amber-600">
                      {"★".repeat(Math.max(1, Math.min(5, review.rating || 5)))}
                    </p>
                    <p className="mt-1 text-sm text-slate-600">{review.comment}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteReview(review._id)}
                    className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-red-500"
                  >
                    Delete
                  </button>
                </div>
              ))
            )}
          </section>
        ) : null}

        {!loading && activeTab === "messages" ? (
          <section className="mt-8 overflow-x-auto">
            <table className="min-w-full overflow-hidden rounded-xl border border-slate-200">
              <thead className="bg-slate-900 text-left text-xs uppercase tracking-wide text-slate-200">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Message</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white text-sm text-slate-700">
                {messages.length === 0 ? (
                  <tr>
                    <td className="px-4 py-4 text-center text-slate-500" colSpan={5}>
                      No messages yet.
                    </td>
                  </tr>
                ) : (
                  messages.map((msg) => (
                    <tr key={msg._id}>
                      <td className="px-4 py-3 font-semibold text-slate-900">{msg.name}</td>
                      <td className="px-4 py-3 text-slate-600">{msg.email}</td>
                      <td className="px-4 py-3 max-w-xs text-slate-600">{msg.message}</td>
                      <td className="px-4 py-3 text-slate-500 whitespace-nowrap">
                        {new Date(msg.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() => deleteMessage(msg._id)}
                          className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-red-500"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </section>
        ) : null}
      </div>
    </main>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
      <p className="text-sm font-medium text-slate-600">{label}</p>
      <p className="mt-2 text-3xl font-black text-slate-900">{value}</p>
    </div>
  );
}
