
"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

function BookingForm() {
  const searchParams = useSearchParams();

  const [trips, setTrips] = useState([]);
  const [loadingTrips, setLoadingTrips] = useState(true);
  const [selectedDestination, setSelectedDestination] = useState("");
  const [travellers, setTravellers] = useState("1");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [bookingId, setBookingId] = useState("");
  const [error, setError] = useState("");
  const [agreed, setAgreed] = useState(false);

  // Always return yyyy-MM-dd
  function normalizeDate(value) {
    if (!value) return "";

    const text = String(value).trim();

    const isoMatch = text.match(/^(\d{4}-\d{2}-\d{2})/);
    if (isoMatch) return isoMatch[1];

    const indianMatch = text.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    if (indianMatch) {
      return `${indianMatch[3]}-${indianMatch[2]}-${indianMatch[1]}`;
    }

    return "";
  }

  useEffect(() => {
    async function loadTrips() {
      try {
        const response = await fetch("/api/bookings?type=trips", {
          cache: "no-store",
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Unable to load trips");
        }

        const activeTrips = (result.trips || []).filter(
          (trip) =>
            String(trip.status || "").trim().toLowerCase() === "active"
        );

        setTrips(activeTrips);
      } catch (err) {
        setError(err.message || "Unable to load trips");
      } finally {
        setLoadingTrips(false);
      }
    }

    loadTrips();
  }, []);

  useEffect(() => {
    const destination = searchParams.get("destination");
    if (destination) setSelectedDestination(destination);
  }, [searchParams]);

  const selectedTrip = useMemo(
    () => trips.find((trip) => trip.slug === selectedDestination),
    [trips, selectedDestination]
  );

  const travelDate = normalizeDate(selectedTrip?.travelDate);

  const price = Number(
    String(selectedTrip?.price ?? "").replace(/[₹,\s]/g, "")
  );

  const advanceAmount =
    Number.isFinite(price) && price > 0
      ? Math.round(price * Number(travellers) * 0.3)
      : 0;

  async function handleSubmit(e) {
    e.preventDefault();

    if (!agreed) {
      setError("Please accept the cancellation policy to continue.");
      return;
    }

    if (!selectedTrip) {
      setError("Please select a valid trip.");
      return;
    }

    if (!travelDate) {
      setError("Invalid travel date. Please contact our team.");
      return;
    }

    setSubmitting(true);
    setError("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const bookingData = {
      name: formData.get("name"),
      email: formData.get("email"),
      mobile: formData.get("mobile"),
      destination: selectedDestination,
      travelDate: travelDate,
      travelers: formData.get("travelers"),
      emergencyContact: formData.get("emergencyContact"),
      age: formData.get("age"),
      gender: formData.get("gender"),
      pickupLocation: formData.get("pickupLocation"),
      specialRequests: formData.get("specialRequests"),
      advanceAmount,
    };

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(bookingData),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || result.error || "Booking failed"
        );
      }

      setBookingId(result.bookingId || "");
      setSubmitted(true);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0b1424] px-5 py-16 text-white">
        <div className="w-full max-w-xl rounded-3xl border border-[#f28c28]/30 bg-[#111e32] p-8 text-center md:p-12">
          <div className="text-6xl">🎉</div>

          <p className="mt-6 text-xs font-black tracking-[0.3em] text-[#f28c28]">
            Stranger To Squad
          </p>

          <h1 className="mt-4 text-3xl font-black">
            Request Submitted!
          </h1>

          <p className="mt-4 leading-7 text-white/60">
            Your booking request has been received. Our team will verify
            availability and contact you with the next steps.
          </p>

          {bookingId && (
            <p className="mt-6 rounded-xl bg-[#0b1424] p-4 font-bold text-[#f28c28]">
              Booking ID: {bookingId}
            </p>
          )}

          <p className="mt-6 text-sm text-white/50">
            Please wait for confirmation before making any payment.
          </p>

          <a
            href="/"
            className="mt-8 inline-flex rounded-full bg-[#f28c28] px-8 py-4 font-black text-[#101827]"
          >
            BACK TO HOME
          </a>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0b1424] px-5 py-12 text-white md:px-8 md:py-20">
      <div className="mx-auto max-w-5xl">
        <a
          href="/"
          className="text-sm font-bold text-white/60 hover:text-[#f28c28]"
        >
          ← Back to Home
        </a>

        <div className="mt-10">
          <p className="text-xs font-black tracking-[0.3em] text-[#f28c28]">
            Stranger To Squad
          </p>

          <h1 className="mt-5 text-4xl font-black md:text-6xl">
            LET'S PLAN YOUR <span className="text-[#f28c28]">TRIP.</span>
          </h1>

          <p className="mt-4 text-white/55">
            Share your details and get ready for an unforgettable adventure.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-10 space-y-8 rounded-3xl border border-white/10 bg-[#111e32] p-6 md:p-10"
        >
          {/* PERSONAL DETAILS */}
          <section>
            <h2 className="text-xl font-black">
              01. Personal Details
            </h2>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <Field label="Full Name *">
                <input
                  required
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  className={inputClass}
                />
              </Field>

              <Field label="Email Address *">
                <input
                  required
                  name="email"
                  type="email"
                  placeholder="your@email.com"
                  className={inputClass}
                />
              </Field>

              <Field label="Mobile Number *">
                <input
                  required
                  name="mobile"
                  type="tel"
                  pattern="[0-9]{10}"
                  maxLength={10}
                  placeholder="10 digit mobile number"
                  className={inputClass}
                />
              </Field>

              <Field label="Emergency Contact *">
                <input
                  required
                  name="emergencyContact"
                  type="tel"
                  pattern="[0-9]{10}"
                  maxLength={10}
                  placeholder="Emergency contact number"
                  className={inputClass}
                />
              </Field>

              <Field label="Age *">
                <input
                  required
                  name="age"
                  type="number"
                  min="18"
                  max="100"
                  placeholder="Your age"
                  className={inputClass}
                />
              </Field>

              <Field label="Gender *">
                <select
                  required
                  name="gender"
                  defaultValue=""
                  className={inputClass}
                >
                  <option value="" disabled>Select gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                  <option value="Prefer not to say">
                    Prefer not to say
                  </option>
                </select>
              </Field>
            </div>
          </section>

          <div className="h-px bg-white/10" />

          {/* TRIP DETAILS */}
          <section>
            <h2 className="text-xl font-black">
              02. Trip Details
            </h2>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <Field label="Choose Your Trip *">
                <select
                  required
                  name="destination"
                  value={selectedDestination}
                  onChange={(e) => setSelectedDestination(e.target.value)}
                  disabled={loadingTrips || trips.length === 0}
                  className={inputClass}
                >
                  <option value="">
                    {loadingTrips
                      ? "Loading trips..."
                      : trips.length === 0
                      ? "No active trips available"
                      : "Select your trip"}
                  </option>

                  {trips.map((trip) => (
                    <option
                      key={trip.tripId || trip.slug}
                      value={trip.slug}
                    >
                      {trip.destination} – {trip.tripName}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Travel Date *">
                <input
                  required
                  readOnly
                  type="text"
                  name="travelDate"
                  value={travelDate}
                  placeholder="Select a trip first"
                  className={inputClass}
                />
              </Field>

              <Field label="Number of Travellers *">
                <select
                  required
                  name="travelers"
                  value={travellers}
                  onChange={(e) => setTravellers(e.target.value)}
                  className={inputClass}
                >
                  {[1, 2, 3, 4, 5, 6].map((number) => (
                    <option key={number} value={number}>
                      {number} {number === 1 ? "Traveller" : "Travellers"}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Pickup Location *">
                <input
                  required
                  name="pickupLocation"
                  type="text"
                  placeholder="Your preferred pickup location"
                  className={inputClass}
                />
              </Field>
            </div>
          </section>

          {/* TRIP PRICE */}
          {selectedTrip && (
            <section className="rounded-2xl border border-[#f28c28]/30 bg-[#0b1424] p-6">
              <p className="text-xs font-black tracking-widest text-[#f28c28]">
                YOUR TRIP ESTIMATE
              </p>

              <div className="mt-5 flex flex-wrap justify-between gap-4">
                <div>
                  <p className="text-sm text-white/50">
                    Price per traveller
                  </p>

                  <p className="mt-1 text-2xl font-black">
                    ₹{Number.isFinite(price) ? price.toLocaleString("en-IN") : "TBA"}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-white/50">
                    Advance (30%) estimate
                  </p>

                  <p className="mt-1 text-2xl font-black text-[#f28c28]">
                    ₹{advanceAmount.toLocaleString("en-IN")}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-xs leading-6 text-white/45">
                This is an estimate based on the selected trip and traveller
                count. Our team will confirm availability and payment details.
                Do not make a payment until you receive confirmation.
              </p>
            </section>
          )}

          <div className="h-px bg-white/10" />

          {/* ADDITIONAL INFORMATION */}
          <section>
            <h2 className="text-xl font-black">
              03. Additional Information
            </h2>

            <div className="mt-6">
              <Field label="Special Requests">
                <textarea
                  name="specialRequests"
                  rows={4}
                  placeholder="Food preferences, requests or anything we should know..."
                  className={inputClass}
                />
              </Field>
            </div>
          </section>

          {/* POLICY */}
          <section className="rounded-2xl border border-white/10 bg-[#0b1424] p-5">
            <h3 className="font-black text-[#f28c28]">
              Cancellation Policy
            </h3>

            <p className="mt-3 text-sm leading-7 text-white/55">
              This trip follows a no-refund cancellation policy. Please review
              the applicable terms with our team before making payment.
            </p>

            <label className="mt-5 flex cursor-pointer items-start gap-3 text-sm text-white/75">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-1 h-4 w-4 accent-[#f28c28]"
              />
              I have read and agree to the cancellation policy.
            </label>
          </section>

          {error && (
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting || loadingTrips || trips.length === 0}
            className="w-full rounded-full bg-[#f28c28] py-5 font-black text-[#101827] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            {submitting ? "SUBMITTING..." : "SUBMIT BOOKING REQUEST ↗"}
          </button>

          <p className="text-center text-xs leading-6 text-white/35">
            Booking confirmation and payment instructions will be shared by
            our team after reviewing your request.
          </p>
        </form>
      </div>
    </main>
  );
}

const inputClass =
  "w-full rounded-xl border border-white/15 bg-[#0b1424] p-4 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-[#f28c28]";

function Field({ label, children }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-white/65">
        {label}
      </label>
      {children}
    </div>
  );
}

// Suspense wrapper fixes Next.js prerender error caused by useSearchParams()
export default function BookingPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#0b1424] text-white">
          Loading booking page...
        </main>
      }
    >
      <BookingForm />
    </Suspense>
  );
}
