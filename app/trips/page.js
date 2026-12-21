
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function AllTripsPage() {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchTrips() {
      try {
        const response = await fetch("/api/bookings?type=trips", {
          cache: "no-store",
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Unable to load trips");
        }

        const tripList = Array.isArray(result.trips)
          ? result.trips
          : [];

        const activeTrips = tripList.filter(
          (trip) =>
            String(trip.status || "Active").toLowerCase() === "active"
        );

        setTrips(activeTrips);
      } catch (err) {
        console.error("Trips error:", err);
        setError("Unable to load trips. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchTrips();
  }, []);

  return (
    <main className="min-h-screen bg-[#f4e8d0] text-[#29271f]">

      {/* TOP BAR */}
      <div className="bg-[#26382c] px-4 py-3 text-center text-xs font-bold tracking-[0.25em] text-[#f5dfb4]">
        STRANGER TO SQUAD · MEET · EXPLORE · BELONG
      </div>

      {/* HEADER */}
      <header className="border-b border-[#b99a6b] bg-[#f5e9d3] px-5 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link href="/" className="font-serif text-xl font-black">
            STRANGER <span className="text-[#a84627]">TO SQUAD</span>
          </Link>

          <Link
            href="/"
            className="rounded-full border border-[#a84627] px-5 py-2 text-sm font-bold text-[#78331e] transition hover:bg-[#a84627] hover:text-white"
          >
            Back to Home
          </Link>
        </div>
      </header>

      {/* HERO */}
      <section
        className="bg-cover bg-center px-5 py-24 text-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(25,39,29,.78),rgba(25,39,29,.78)),url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <p className="text-xs font-black tracking-[0.3em] text-[#f3cf8b]">
          YOUR NEXT ADVENTURE AWAITS
        </p>

        <h1 className="mt-5 font-serif text-4xl font-black text-[#fff1d6] md:text-6xl">
          Explore Our{" "}
          <span className="italic text-[#e68b5e]">Trips</span>
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#f5e9d3] md:text-base">
          Come as strangers, leave as a squad. Discover exciting destinations
          and find your next adventure with us.
        </p>
      </section>

      {/* ALL TRIPS */}
      <section className="mx-auto min-h-[450px] max-w-7xl px-5 py-16 md:px-10">

        <div className="mb-10 text-center">
          <p className="text-xs font-black tracking-[0.25em] text-[#a84627]">
            FIND YOUR NEXT ADVENTURE
          </p>

          <h2 className="mt-3 font-serif text-3xl font-black md:text-4xl">
            All Upcoming Trips
          </h2>

          <p className="mt-3 text-sm text-[#665c4d]">
            Explore our available trips and book your place.
          </p>
        </div>

        {loading ? (
          <div className="py-16 text-center">
            <p className="font-semibold">Loading trips...</p>
          </div>
        ) : error ? (
          <div className="py-16 text-center text-red-700">
            {error}
          </div>
        ) : trips.length === 0 ? (
          <div className="rounded-xl border border-[#b99a6b] bg-[#f9efde] px-5 py-16 text-center">
            <div className="text-5xl">🏔️</div>

            <h3 className="mt-5 font-serif text-2xl font-bold">
              New Adventures Coming Soon!
            </h3>

            <p className="mt-3 text-sm text-[#665c4d]">
              We are planning exciting trips. Please check back soon.
            </p>

            <Link
              href="/"
              className="mt-6 inline-flex rounded-full bg-[#a84627] px-7 py-3 text-sm font-bold text-white"
            >
              Back to Home
            </Link>
          </div>
        ) : (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

            {trips.map((trip, index) => {
              const tripSlug = trip.slug || trip.tripId || "";

              const image =
                trip.image || trip.imageUrl || trip.tripImage || "";

              return (
                <article
                  key={trip.id || trip.tripId || index}
                  className="overflow-hidden rounded-xl border border-[#c5aa7e] bg-[#fff5e3] shadow-md transition hover:-translate-y-1 hover:shadow-xl"
                >
                  {/* TRIP IMAGE */}
                  <div className="relative h-56 overflow-hidden">
                    {image ? (
                      <img
                        src={image}
                        alt={trip.tripName || "Travel trip"}
                        className="h-full w-full object-cover transition duration-500 hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-[#d8c5a4] text-6xl">
                        🏔️
                      </div>
                    )}

                    <span className="absolute left-4 top-4 rounded-full bg-[#e9c37e] px-4 py-2 text-xs font-bold text-[#392d1e]">
                      Upcoming Trip
                    </span>
                  </div>

                  {/* TRIP DETAILS */}
                  <div className="p-6">

                    <h3 className="font-serif text-2xl font-black">
                      {trip.tripName || trip.name || "Adventure Trip"}
                    </h3>

                    <div className="mt-4 space-y-3 text-sm text-[#665a47]">
                      <p>
                        📍 {trip.destination || "Destination to be announced"}
                      </p>

                      <p>
                        📅 {trip.travelDate || trip.date || "Date to be announced"}
                      </p>

                      <p>
                        💰 ₹ {trip.price || trip.tripPrice || "Contact us"}
                      </p>
                    </div>

                    <Link
  href={`/trips/${trip.slug || trip.tripId || (trip.tripName || trip.name || trip.destination || "trip").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`}
  className="mt-6 inline-flex w-full justify-center rounded-full bg-[#f28c28] px-6 py-3 text-sm font-black text-[#111827] transition hover:bg-white"
>
  View Trip Details →
</Link>

                  </div>
                </article>
              );
            })}

          </div>
        )}
      </section>

      {/* FOOTER */}
      <footer className="bg-[#281707] px-5 py-8 text-center text-sm text-[#d9cbb0]">
        <p>
          © {new Date().getFullYear()} Stranger To Squad. All rights reserved.
        </p>

        <Link
          href="/"
          className="mt-3 inline-block text-[#e68b5e] hover:underline"
        >
          Home
        </Link>
      </footer>

    </main>
  );
}
