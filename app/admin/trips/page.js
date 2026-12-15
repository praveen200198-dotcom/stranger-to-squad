
"use client";

import { useEffect, useState } from "react";

const emptyForm = {
  tripName: "",
  destination: "",
  slug: "",
  price: "",
  travelDate: "",
  availableSeats: "",
  description: "",
  image: "",
  itinerary: "",
  inclusions: "",
  exclusions: "",
  highlights: "",
  status: "Active",
};

export default function AdminTripsPage() {
  const [trips, setTrips] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function loadTrips() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/bookings?type=trips", {
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to load trips");
      }

      setTrips(result.trips || []);
    } catch (err) {
      setError(err.message || "Unable to load trips");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTrips();
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
      ...(name === "tripName" && !editingId
        ? {
            slug: value
              .toLowerCase()
              .trim()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/^-|-$/g, ""),
          }
        : {}),
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      const payload = {
        ...form,
        price: Number(form.price),
        availableSeats: Number(form.availableSeats),
        ...(editingId
          ? { action: "updateTrip", tripId: editingId }
          : { action: "createTrip" }),
      };

      const response = await fetch("/api/bookings", {
        method: editingId ? "PATCH" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to save trip");
      }

      alert(editingId ? "Trip updated successfully!" : "Trip added successfully!");

      setForm(emptyForm);
      setEditingId("");
      await loadTrips();
    } catch (err) {
      setError(err.message || "Unable to save trip");
    } finally {
      setSaving(false);
    }
  }

  function editTrip(trip) {
    setEditingId(trip.tripId);

    setForm({
      tripName: trip.tripName || "",
      destination: trip.destination || "",
      slug: trip.slug || "",
      price: String(trip.price ?? ""),
      travelDate: trip.travelDate
        ? String(trip.travelDate).slice(0, 10)
        : "",
      availableSeats: String(trip.availableSeats ?? ""),
      description: trip.description || "",
      image: trip.image || "",
      itinerary: trip.itinerary || "",
      inclusions: trip.inclusions || "",
      exclusions: trip.exclusions || "",
      highlights: trip.highlights || "",
      status: trip.status || "Active",
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function deleteTrip(tripId) {
    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this trip?"
    );

    if (!confirmed) return;

    try {
      const response = await fetch("/api/bookings", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ tripId }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to delete trip");
      }

      alert("Trip deleted successfully!");
      await loadTrips();
    } catch (err) {
      setError(err.message || "Unable to delete trip");
    }
  }

  function cancelEdit() {
    setForm(emptyForm);
    setEditingId("");
    setError("");
  }

  const inputClass =
    "w-full rounded-xl border border-white/20 bg-[#101a20] p-4 text-white outline-none focus:border-orange-400";

  const labelClass = "mb-2 block text-sm font-semibold text-gray-300";

  return (
    <main className="min-h-screen bg-[#0c1216] px-5 py-10 text-white md:px-12">
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold tracking-widest text-orange-400">
              Stranger To Squad
            </p>
            <h1 className="mt-3 text-4xl font-black">
              TRIP MANAGEMENT
            </h1>
            <p className="mt-2 text-gray-400">
              Create and manage your travel adventures.
            </p>
          </div>

          <a
            href="/admin"
            className="rounded-xl border border-white/10 bg-[#19272e] px-5 py-3 font-bold hover:bg-[#243943]"
          >
            ← Admin Dashboard
          </a>
        </div>

        {/* TRIP FORM */}
        <section className="mb-10 rounded-3xl border border-white/10 bg-[#142329] p-6 md:p-9">
          <div className="mb-8">
            <p className="text-xs font-black tracking-widest text-orange-400">
              TRIP DETAILS
            </p>
            <h2 className="mt-2 text-2xl font-black">
              {editingId ? "Edit Trip" : "Add New Trip"}
            </h2>
            <p className="mt-2 text-sm text-gray-400">
              Fill in the information that visitors will see on your website.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">

            {/* BASIC INFORMATION */}
            <div>
              <label className={labelClass}>Trip Name *</label>
              <input
                required
                name="tripName"
                value={form.tripName}
                onChange={handleChange}
                placeholder="Example: Kolli Hills Adventure"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Destination *</label>
              <input
                required
                name="destination"
                value={form.destination}
                onChange={handleChange}
                placeholder="Example: Kolli Hills, Tamil Nadu"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>URL Slug *</label>
              <input
                required
                name="slug"
                value={form.slug}
                onChange={handleChange}
                placeholder="kolli-hills"
                className={inputClass}
              />
              <p className="mt-2 text-xs text-gray-500">
                Used in the trip website URL. Keep it unique.
              </p>
            </div>

            <div>
              <label className={labelClass}>Trip Price (INR) *</label>
              <input
                required
                type="number"
                min="0"
                name="price"
                value={form.price}
                onChange={handleChange}
                placeholder="6999"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Travel Date *</label>
              <input
                required
                type="date"
                name="travelDate"
                value={form.travelDate}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Available Seats *</label>
              <input
                required
                type="number"
                min="0"
                name="availableSeats"
                value={form.availableSeats}
                onChange={handleChange}
                placeholder="25"
                className={inputClass}
              />
            </div>

            <div className="md:col-span-2">
              <label className={labelClass}>Trip Image URL *</label>
              <input
                required
                type="url"
                name="image"
                value={form.image}
                onChange={handleChange}
                placeholder="https://example.com/trip-image.jpg"
                className={inputClass}
              />
            </div>

            <div className="md:col-span-2">
              <label className={labelClass}>Trip Description *</label>
              <textarea
                required
                rows={4}
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Describe the destination and travel experience..."
                className={inputClass}
              />
            </div>

            {/* ITINERARY */}
            <div className="md:col-span-2 mt-5 border-t border-white/10 pt-7">
              <p className="text-xs font-black tracking-widest text-orange-400">
                JOURNEY PLANNER
              </p>
              <h3 className="mt-2 text-xl font-black">
                Day-wise Itinerary
              </h3>
              <p className="mt-2 text-sm text-gray-400">
                Enter each day's plan on a separate line.
              </p>
            </div>

            <div className="md:col-span-2">
              <label className={labelClass}>Itinerary</label>
              <textarea
                rows={7}
                name="itinerary"
                value={form.itinerary}
                onChange={handleChange}
                placeholder={"Day 1 - Departure and sightseeing\nDay 2 - Explore the destination\nDay 3 - Return journey"}
                className={inputClass}
              />
            </div>

            {/* INCLUSIONS */}
            <div className="md:col-span-2 mt-5 border-t border-white/10 pt-7">
              <p className="text-xs font-black tracking-widest text-green-400">
                PACKAGE INFORMATION
              </p>
              <h3 className="mt-2 text-xl font-black">
                Inclusions & Exclusions
              </h3>
            </div>

            <div>
              <label className={labelClass}>What's Included?</label>
              <textarea
                rows={6}
                name="inclusions"
                value={form.inclusions}
                onChange={handleChange}
                placeholder={"Transportation\nAccommodation\nBreakfast\nSightseeing"}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>What's Not Included?</label>
              <textarea
                rows={6}
                name="exclusions"
                value={form.exclusions}
                onChange={handleChange}
                placeholder={"Personal expenses\nEntry tickets\nAdditional meals"}
                className={inputClass}
              />
            </div>

            {/* HIGHLIGHTS */}
            <div className="md:col-span-2">
              <label className={labelClass}>Trip Highlights</label>
              <textarea
                rows={5}
                name="highlights"
                value={form.highlights}
                onChange={handleChange}
                placeholder={"Waterfall visits\nMountain viewpoints\nPhotography spots\nGroup activities"}
                className={inputClass}
              />
            </div>

            {/* STATUS */}
            <div>
              <label className={labelClass}>Trip Status</label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            {error && (
              <div className="rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-red-300 md:col-span-2">
                {error}
              </div>
            )}

            {/* BUTTONS */}
            <div className="flex flex-wrap gap-3 md:col-span-2">
              <button
                type="submit"
                disabled={saving}
                className="rounded-xl bg-orange-500 px-9 py-4 font-black text-black transition hover:bg-orange-400 disabled:opacity-50"
              >
                {saving
                  ? "SAVING..."
                  : editingId
                    ? "UPDATE TRIP"
                    : "ADD TRIP"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="rounded-xl bg-gray-700 px-8 py-4 font-bold hover:bg-gray-600"
                >
                  CANCEL
                </button>
              )}
            </div>
          </form>
        </section>

        {/* ALL TRIPS */}
        <section>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-black tracking-widest text-orange-400">
                YOUR DESTINATIONS
              </p>
              <h2 className="mt-2 text-2xl font-black">
                All Trips ({trips.length})
              </h2>
            </div>

            <button
              type="button"
              onClick={loadTrips}
              className="rounded-xl border border-white/10 bg-[#19272e] px-5 py-3 font-bold hover:bg-[#243943]"
            >
              ↻ Refresh
            </button>
          </div>

          {loading ? (
            <p className="text-gray-400">Loading trips...</p>
          ) : trips.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-[#142329] p-10 text-center text-gray-400">
              No trips added yet. Use the form above to add your first trip.
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {trips.map((trip) => (
                <article
                  key={trip.tripId}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-[#142329]"
                >
                  {trip.image && (
                    <img
                      src={trip.image}
                      alt={trip.tripName}
                      className="h-48 w-full object-cover"
                    />
                  )}

                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-xl font-bold">
                          {trip.tripName}
                        </h3>
                        <p className="mt-1 text-sm text-gray-400">
                          {trip.destination}
                        </p>
                      </div>

                      <span
                        className={`rounded-full px-3 py-1 text-xs ${
                          trip.status === "Active"
                            ? "bg-green-500/20 text-green-400"
                            : "bg-gray-500/20 text-gray-400"
                        }`}
                      >
                        {trip.status}
                      </span>
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                      <p className="font-bold text-orange-400">
                        ₹{trip.price}
                      </p>
                      <p className="text-gray-300">
                        Seats: {trip.availableSeats}
                      </p>
                      <p className="col-span-2 text-gray-400">
                        Date: {String(trip.travelDate || "").slice(0, 10)}
                      </p>
                    </div>

                    <div className="mt-5 space-y-2 text-xs text-gray-400">
                      <p>
                        Itinerary: {trip.itinerary ? "Added" : "Not added"}
                      </p>
                      <p>
                        Inclusions: {trip.inclusions ? "Added" : "Not added"}
                      </p>
                      <p>
                        Exclusions: {trip.exclusions ? "Added" : "Not added"}
                      </p>
                      <p>
                        Highlights: {trip.highlights ? "Added" : "Not added"}
                      </p>
                    </div>

                    <div className="mt-6 flex gap-3">
                      <button
                        type="button"
                        onClick={() => editTrip(trip)}
                        className="flex-1 rounded-lg bg-orange-500 py-3 font-bold text-black hover:bg-orange-400"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => deleteTrip(trip.tripId)}
                        className="flex-1 rounded-lg bg-red-600 py-3 font-bold text-white hover:bg-red-500"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
