
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

function TripImage({ src, alt }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="flex h-56 w-full items-center justify-center bg-slate-800 text-5xl">
        🏔️
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className="h-56 w-full object-cover transition duration-700 group-hover:scale-105"
    />
  );
}

export default function AllTripsPage() {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadTrips() {
      try {
        const response = await fetch("/api/bookings?type=trips", {
          cache: "no-store",
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Unable to load trips");
        }

        if (active) {
          const allTrips = Array.isArray(result.trips)
            ? result.trips
            : [];

          setTrips(
            allTrips.filter(
              (trip) =>
                String(trip.status || "Active").toLowerCase() === "active"
            )
          );
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Unable to load trips");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadTrips();

    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="min-h-screen bg-[#0b1424] px-5 py-12 text-white md:px-10">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/#trips"
          className="inline-flex rounded-full border border-white/20 px-5 py-3 text-sm font-bold text-slate-300 transition hover:border-[#f28c28] hover:text-[#f28c28]"
        >
          ← Back to Home
        </Link>

        <div className="mb-10 mt-10">
          <p className="text-xs font-black uppercase tracking-[0.3em] text-[#f28c28]">
            FIND YOUR NEXT ADVENTURE
          </p>

          <h1 className="mt-3 text-4xl font-black md:text-5xl">
            All <span className="text-[#f28c28]">Upcoming Trips</span>
          </h1>

          <p className="mt-4 text-slate-400">
            Explore all available trips and choose your next journey.
          </p>
        </div>

        {loading ? (
          <p className="py-12 text-center text-slate-400">
            Loading trips...
          </p>
        ) : error ? (
          <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-6 text-red-300">
            {error}
          </div>
        ) : trips.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#111e32] p-10 text-center">
            <h2 className="text-xl font-bold">
              No upcoming trips available right now.
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Please check again soon.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {trips.map((trip, index) => (
              <article
                key={trip.tripId || trip.slug || index}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#111e32] transition hover:-translate-y-1 hover:border-[#f28c28]/60"
              >
                <div className="overflow-hidden">
                  <TripImage
                    src={trip.image}
                    alt={trip.tripName || "Travel destination"}
                  />
                </div>

                <div className="p-6">
                  <h2 className="text-xl font-black">
                    {trip.tripName || "Adventure Trip"}
                  </h2>

                  <p className="mt-3 text-sm text-slate-400">
                    📍 {trip.destination || "Destination"}
                  </p>

                  <p className="mt-2 text-sm text-slate-400">
                    📅 {trip.travelDate || "Date to be announced"}
                  </p>

                  <p className="mt-2 text-sm text-slate-400">
                    💰 ₹{trip.price ?? "Contact us"}
                  </p>

                  <Link
                    href={`/trips/${trip.slug || trip.tripId}`}
                    className="mt-6 inline-flex w-full justify-center rounded-full bg-[#f28c28] px-6 py-3 text-sm font-black text-[#111827] transition hover:bg-white"
                  >
                    View Trip Details →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
