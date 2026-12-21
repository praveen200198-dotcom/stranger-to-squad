
"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

function formatSlug(value) {
  return String(value || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function TripDetailsPage() {
  const params = useParams();
  const slug = Array.isArray(params.slug) ? params.slug[0] : params.slug;

  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadTrip() {
      try {
        const response = await fetch("/api/bookings?type=trips", {
          cache: "no-store",
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Unable to load trip");
        }

        const allTrips = Array.isArray(result.trips)
          ? result.trips
          : [];

        const selectedTrip = allTrips.find((item) => {
          const possibleSlugs = [
            item.slug,
            item.tripId,
            item.tripName,
            item.name,
            item.destination,
          ];

          return possibleSlugs.some(
            (value) => formatSlug(value) === formatSlug(slug)
          );
        });

        if (!selectedTrip) {
          throw new Error("This trip is not available.");
        }

        if (active) {
          setTrip(selectedTrip);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Unable to load trip details.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    if (slug) {
      loadTrip();
    }

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0b1424] text-white">
        <p>Loading trip details...</p>
      </main>
    );
  }

  if (error || !trip) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#0b1424] px-5 text-center text-white">
        <h1 className="text-3xl font-bold">Trip Not Available</h1>
        <p className="mt-3 text-slate-400">
          {error || "We could not find this trip."}
        </p>
        <Link
          href="/trips"
          className="mt-6 rounded-full bg-[#f28c28] px-6 py-3 font-bold text-black"
        >
          View All Trips
        </Link>
      </main>
    );
  }

  const image = trip.image || trip.imageUrl || trip.tripImage || "";

  return (
    <main className="min-h-screen bg-[#0b1424] px-5 py-12 text-white md:px-10">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/"
          className="inline-flex rounded-full border border-white/20 px-5 py-3 text-sm font-bold text-slate-300 hover:border-[#f28c28] hover:text-[#f28c28]"
        >
          ← Back to Home
        </Link>

        <div className="mt-8 overflow-hidden rounded-3xl border border-white/10 bg-[#111e32]">
          {image ? (
            <img
              src={image}
              alt={trip.tripName || "Trip destination"}
              className="h-72 w-full object-cover md:h-[450px]"
            />
          ) : (
            <div className="flex h-72 items-center justify-center bg-slate-800 text-7xl">
              🏔️
            </div>
          )}

          <div className="p-6 md:p-10">
            <p className="text-xs font-black uppercase tracking-[0.3em] text-[#f28c28]">
              YOUR NEXT ADVENTURE
            </p>

            <h1 className="mt-3 text-3xl font-black md:text-5xl">
              {trip.tripName || trip.name || "Adventure Trip"}
            </h1>

            <div className="mt-6 grid gap-4 text-slate-300 sm:grid-cols-2">
              <p>📍 Destination: {trip.destination || "To be announced"}</p>
              <p>📅 Date: {trip.travelDate || trip.date || "To be announced"}</p>
              <p>💰 Price: ₹{trip.price ?? trip.tripPrice ?? "Contact us"}</p>
              <p>👥 Available seats: {trip.availableSeats ?? "Contact us"}</p>
            </div>

            {trip.description && (
              <section className="mt-8 border-t border-white/10 pt-6">
                <h2 className="text-xl font-bold text-[#f28c28]">
                  About This Trip
                </h2>
                <p className="mt-3 whitespace-pre-line leading-7 text-slate-300">
                  {trip.description}
                </p>
              </section>
            )}

            <Link
              href={`/booking?trip=${encodeURIComponent(
                trip.tripId || trip.slug || slug
              )}`}
              className="mt-8 inline-flex w-full justify-center rounded-full bg-[#f28c28] px-7 py-4 font-black text-[#111827] transition hover:bg-white"
            >
              Book This Trip →
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
