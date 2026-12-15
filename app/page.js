
"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

const BRAND_NAME = "STRANGER TO SQUAD";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&auto=format&fit=crop&q=85";

const destinations = [
  { name: "Munnar", image: "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=900&auto=format&fit=crop&q=85", label: "Hill Station" },
  { name: "Ooty", image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900&auto=format&fit=crop&q=85", label: "Nature Escape" },
  { name: "Kodaikanal", image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=900&auto=format&fit=crop&q=85", label: "Mountain Views" },
  { name: "Pondicherry", image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=900&auto=format&fit=crop&q=85", label: "Beach Escape" },
  { name: "Yercaud", image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900&auto=format&fit=crop&q=85", label: "Forest Retreat" },
  { name: "Coorg", image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=900&auto=format&fit=crop&q=85", label: "Green Getaway" },
];

const activities = [
  { title: "Trekking", image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&auto=format&fit=crop&q=85" },
  { title: "Camping", image: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=800&auto=format&fit=crop&q=85" },
  { title: "Road Trips", image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&auto=format&fit=crop&q=85" },
  { title: "Waterfalls", image: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=800&auto=format&fit=crop&q=85" },
  { title: "Beach Trips", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=85" },
  { title: "Group Adventures", image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&auto=format&fit=crop&q=85" },
];

const gallery = [
  "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=700&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=700&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1551632811-561732d1e306?w=700&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=700&auto=format&fit=crop&q=85",
];

function formatPrice(value) {
  const amount = Number(String(value ?? "").replace(/[₹,\s]/g, ""));
  if (!Number.isFinite(amount)) return value || "TBA";
  return `₹${amount.toLocaleString("en-IN")}`;
}

function formatDate(value) {
  if (!value) return "Date to be announced";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function Home() {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchDestination, setSearchDestination] = useState("");

  useEffect(() => {
    async function loadTrips() {
      try {
        const response = await fetch("/api/bookings?type=trips", {
          cache: "no-store",
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error("Unable to load trips");
        }

        setTrips(
          (result.trips || []).filter(
            (trip) =>
              String(trip.status || "").trim().toLowerCase() === "active"
          )
        );
      } catch (err) {
        console.error(err);
        setError("Trips could not be loaded right now.");
      } finally {
        setLoading(false);
      }
    }

    loadTrips();
  }, []);

  const filteredTrips = useMemo(() => {
    const search = searchDestination.trim().toLowerCase();

    if (!search) return trips;

    return trips.filter((trip) =>
      `${trip.destination || ""} ${trip.tripName || ""}`
        .toLowerCase()
        .includes(search)
    );
  }, [trips, searchDestination]);

  function closeMenu() {
    setMenuOpen(false);
  }

  function handleSearch(event) {
    event.preventDefault();
    document.getElementById("trips")?.scrollIntoView({
      behavior: "smooth",
    });
  }

  function selectDestination(name) {
    setSearchDestination(name);
    document.getElementById("trips")?.scrollIntoView({
      behavior: "smooth",
    });
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#0b1424] text-white">
      {/* TOP BAR */}
      <div className="bg-[#f28c28] px-5 py-3 text-center text-xs font-bold tracking-wider text-[#101827] md:text-sm">
        Stranger To Squad &nbsp; · &nbsp; MEET · EXPLORE · BELONG
      </div>

      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b1424]/95 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
          <Link href="/" className="flex items-center gap-3" onClick={closeMenu}>
            <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#f28c28] bg-[#111e32] text-lg font-black">
              S<span className="text-[#f28c28]">S</span>
            </div>

            <div>
              <p className="text-base font-black tracking-wide">
                STRANGER <span className="text-[#f28c28]">TO SQUAD</span>
              </p>
              <p className="text-[9px] font-bold tracking-[0.25em] text-white/50">
                MEET · EXPLORE · BELONG
              </p>
            </div>
          </Link>

          <div className="hidden items-center gap-7 text-sm font-semibold text-white/75 lg:flex">
            <a href="#home" className="text-[#f28c28]">Home</a>
            <a href="#about" className="transition hover:text-[#f28c28]">About</a>
            <a href="#trips" className="transition hover:text-[#f28c28]">All Trips</a>
            <a href="#destinations" className="transition hover:text-[#f28c28]">Destinations</a>
            <a href="#activities" className="transition hover:text-[#f28c28]">Activities</a>
            <a href="#contact" className="transition hover:text-[#f28c28]">Contact</a>
          </div>

          <a
            href="#trips"
            className="hidden rounded-full bg-[#f28c28] px-7 py-3 text-sm font-black text-[#111827] transition hover:bg-white lg:inline-flex"
          >
            Explore Trips ↗
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="rounded-lg border border-white/20 px-4 py-2 text-xl lg:hidden"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </nav>

        {menuOpen && (
          <div className="absolute left-0 right-0 top-full mx-4 rounded-2xl border border-white/10 bg-[#111e32] p-6 shadow-xl lg:hidden">
            <div className="flex flex-col gap-5 text-sm font-semibold">
              <a href="#home" onClick={closeMenu}>Home</a>
              <a href="#about" onClick={closeMenu}>About</a>
              <a href="#trips" onClick={closeMenu}>All Trips</a>
              <a href="#destinations" onClick={closeMenu}>Destinations</a>
              <a href="#activities" onClick={closeMenu}>Activities</a>
              <a href="#contact" onClick={closeMenu}>Contact</a>
              <a
                href="#trips"
                onClick={closeMenu}
                className="rounded-full bg-[#f28c28] px-6 py-3 text-center text-[#111827]"
              >
                Explore Trips
              </a>
            </div>
          </div>
        )}
      </header>

      {/* HERO */}
      <section
        id="home"
        className="relative flex min-h-[720px] items-center overflow-hidden bg-[#101c2e] md:min-h-[790px]"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(7,15,28,.92) 0%, rgba(7,15,28,.65) 55%, rgba(7,15,28,.25) 100%), url("${FALLBACK_IMAGE}")`,
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#0b1424] via-transparent to-[#0b1424]/20" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-32 pt-24 md:px-10">
          <div className="max-w-4xl">
            <p className="mb-7 inline-flex items-center gap-3 text-xs font-black tracking-[0.3em] text-[#f28c28] md:text-sm">
              <span className="h-px w-10 bg-[#f28c28]" />
              YOUR NEXT ADVENTURE STARTS HERE
            </p>

            <h1 className="max-w-4xl text-5xl font-black leading-[1.08] tracking-tight sm:text-6xl md:text-8xl">
              Come as <span className="text-[#f28c28]">Stranger,</span>
              <br />
              Leave as a Squad.
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-white/75 md:text-lg">
              Come solo, travel together, and create unforgettable memories.
              Discover new places and meet people who become your travel family.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#trips"
                className="rounded-full bg-[#f28c28] px-8 py-4 text-sm font-black text-[#111827] transition hover:bg-white"
              >
                Explore Upcoming Trips ↗
              </a>

              <a
                href="#about"
                className="rounded-full border border-white/50 px-8 py-4 text-sm font-bold text-white transition hover:border-[#f28c28] hover:text-[#f28c28]"
              >
                Discover Our Story
              </a>
            </div>

            <div className="mt-14 flex flex-wrap gap-8 border-t border-white/20 pt-7">
              <div>
                <p className="text-2xl font-black text-[#f28c28]">01</p>
                <p className="mt-1 text-xs text-white/60">Choose a trip</p>
              </div>
              <div>
                <p className="text-2xl font-black text-[#f28c28]">02</p>
                <p className="mt-1 text-xs text-white/60">Meet your squad</p>
              </div>
              <div>
                <p className="text-2xl font-black text-[#f28c28]">03</p>
                <p className="mt-1 text-xs text-white/60">Make memories</p>
              </div>
            </div>
          </div>
        </div>

        {/* SEARCH */}
        <form
          onSubmit={handleSearch}
          className="absolute bottom-6 left-5 right-5 z-20 mx-auto grid max-w-5xl gap-3 rounded-2xl border border-white/10 bg-white p-4 shadow-2xl md:bottom-10 md:grid-cols-[1fr_auto] md:items-center md:p-5"
        >
          <div className="flex items-center gap-3 rounded-xl border border-gray-200 px-4 py-3">
            <span className="text-2xl text-[#f28c28]">⌖</span>
            <div className="flex-1">
              <label
                htmlFor="destination-search"
                className="block text-[10px] font-black uppercase tracking-wider text-gray-400"
              >
                Destination
              </label>
              <input
                id="destination-search"
                type="text"
                value={searchDestination}
                onChange={(event) => setSearchDestination(event.target.value)}
                placeholder="Where do you want to go?"
                className="w-full bg-transparent text-sm font-semibold text-[#172033] outline-none placeholder:font-normal"
              />
            </div>
          </div>

          <button
            type="submit"
            className="rounded-xl bg-[#f28c28] px-10 py-4 text-sm font-black text-[#111827] transition hover:bg-[#172033] hover:text-white"
          >
            Search Trips →
          </button>
        </form>
      </section>

      {/* UPCOMING TRIPS */}
      <section id="trips" className="bg-[#0b1424] px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-xs font-black tracking-[0.3em] text-[#f28c28]">
                FIND YOUR NEXT ADVENTURE
              </p>
              <h2 className="mt-4 text-3xl font-black md:text-5xl">
                Upcoming <span className="text-[#f28c28]">Trips</span>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-white/55 md:text-base">
                Handpicked journeys, beautiful destinations, and great people.
                Pick a trip and become part of the squad.
              </p>
            </div>
            <span className="rounded-full border border-white/15 px-5 py-2 text-xs font-bold text-white/60">
              LET'S TRAVEL TOGETHER
            </span>
          </div>

          {loading ? (
            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-[440px] animate-pulse rounded-2xl bg-white/10"
                />
              ))}
            </div>
          ) : error ? (
            <div className="rounded-2xl border border-white/10 bg-[#111e32] p-10 text-center text-white/60">
              {error}
            </div>
          ) : filteredTrips.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-[#111e32] p-12 text-center">
              <h3 className="text-2xl font-black">
                {trips.length === 0 ? "New Adventures Coming Soon" : "No Matching Trips Found"}
              </h3>
              <p className="mt-3 text-sm text-white/55">
                {trips.length === 0
                  ? "Stay connected for our upcoming travel announcements."
                  : "Try another destination name."}
              </p>
              {searchDestination && (
                <button
                  type="button"
                  onClick={() => setSearchDestination("")}
                  className="mt-5 rounded-full bg-[#f28c28] px-6 py-3 text-sm font-black text-[#111827]"
                >
                  Clear Search
                </button>
              )}
            </div>
          ) : (
            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {filteredTrips.map((trip) => (
                <article
                  key={trip.tripId || trip.slug}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-[#111e32] transition duration-300 hover:-translate-y-2 hover:border-[#f28c28]/60 hover:shadow-2xl hover:shadow-black/30"
                >
                  <div className="relative h-60 overflow-hidden">
                    <img
                      src={trip.image || FALLBACK_IMAGE}
                      alt={trip.tripName || "Travel destination"}
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = FALLBACK_IMAGE;
                      }}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-[#f28c28] px-4 py-2 text-[10px] font-black uppercase tracking-wider text-[#111827]">
                      Upcoming Trip
                    </span>
                    <span className="absolute bottom-4 left-4 rounded-full bg-[#0b1424]/90 px-4 py-2 text-xs font-bold text-white">
                      📍 {trip.destination}
                    </span>
                  </div>

                  <div className="p-6">
                    <p className="text-xs font-bold text-[#f28c28]">
                      {formatDate(trip.travelDate)}
                    </p>
                    <h3 className="mt-3 text-xl font-black text-white">
                      {trip.tripName}
                    </h3>
                    <p className="mt-3 line-clamp-3 min-h-[66px] text-sm leading-6 text-white/55">
                      {trip.description || "An unforgettable group adventure awaits you."}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-5">
                      <div>
                        <p className="text-xs text-white/40">Starting from</p>
                        <p className="mt-1 text-2xl font-black text-[#f28c28]">
                          {formatPrice(trip.price)}
                        </p>
                        <p className="text-[10px] text-white/40">Per person</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-white">
                          {trip.availableSeats ?? "—"} Seats
                        </p>
                        <p className="text-[10px] text-white/40">Available</p>
                      </div>
                    </div>

                    <Link
                      href={`/trips/${encodeURIComponent(trip.slug)}`}
                      className="mt-6 flex w-full items-center justify-center rounded-full bg-[#f28c28] px-6 py-4 text-sm font-black text-[#111827] transition hover:bg-white"
                    >
                      View Trip Details →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="bg-[#111e32] px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200&auto=format&fit=crop&q=85"
              alt="Friends travelling together"
              loading="lazy"
              className="h-[360px] w-full rounded-3xl object-cover md:h-[500px]"
            />
            <div className="absolute -bottom-5 right-5 rounded-2xl bg-[#f28c28] p-5 text-[#111827] shadow-xl md:right-[-20px]">
              <p className="text-2xl font-black">One Squad</p>
              <p className="text-xs font-bold">Endless Memories</p>
            </div>
          </div>

          <div className="pt-5 lg:pl-10">
            <p className="text-xs font-black tracking-[0.3em] text-[#f28c28]">
              ABOUT STRANGER TO SQUAD
            </p>
            <h2 className="mt-5 text-4xl font-black leading-tight md:text-5xl">
              Travel Together.
              <br />
              <span className="text-[#f28c28]">Become A Squad.</span>
            </h2>
            <p className="mt-7 leading-8 text-white/65">
              Travelling solo doesn't mean travelling alone. Stranger To Squad
              brings people together through shared journeys, exciting
              destinations, and unforgettable group experiences.
            </p>
            <p className="mt-4 leading-8 text-white/65">
              Come as you are, meet new people, explore beautiful places, and
              take home memories that last long after the trip ends.
            </p>
            <a
              href="#trips"
              className="mt-8 inline-flex rounded-full bg-[#f28c28] px-8 py-4 text-sm font-black text-[#111827] transition hover:bg-white"
            >
              Explore Our Trips →
            </a>
          </div>
        </div>
      </section>

      {/* DESTINATIONS */}
      <section id="destinations" className="bg-[#0b1424] px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-black tracking-[0.3em] text-[#f28c28]">
            GET INSPIRED
          </p>
          <h2 className="mt-4 text-3xl font-black md:text-5xl">
            Popular <span className="text-[#f28c28]">Destinations</span>
          </h2>
          <p className="mt-4 text-sm text-white/55">
            Find a place that makes you want to pack your bags.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {destinations.map((place) => (
              <button
                key={place.name}
                type="button"
                onClick={() => selectDestination(place.name)}
                className="group relative h-72 overflow-hidden rounded-2xl text-left"
              >
                <img
                  src={place.image}
                  alt={place.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07101d]/90 via-black/10 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <p className="text-xs font-semibold text-white/70">{place.label}</p>
                  <h3 className="mt-1 text-3xl font-black text-white">{place.name}</h3>
                  <p className="mt-2 text-xs font-black text-[#f28c28]">
                    EXPLORE DESTINATION →
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ACTIVITIES */}
      <section id="activities" className="bg-[#111e32] px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-xs font-black tracking-[0.3em] text-[#f28c28]">
            EXPERIENCE MORE
          </p>
          <h2 className="mt-4 text-3xl font-black md:text-5xl">
            Adventures <span className="text-[#f28c28]">We Love</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/55">
            From mountain trails to beach sunsets, make every moment count.
          </p>

          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
            {activities.map((activity) => (
              <div
                key={activity.title}
                className="group relative h-52 overflow-hidden rounded-2xl md:h-72"
              >
                <img
                  src={activity.image}
                  alt={activity.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <h3 className="absolute bottom-5 left-5 text-lg font-black text-white md:bottom-7 md:left-7 md:text-2xl">
                  {activity.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section id="why-us" className="bg-[#0b1424] px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-xs font-black tracking-[0.3em] text-[#f28c28]">
              THE SQUAD DIFFERENCE
            </p>
            <h2 className="mt-4 text-3xl font-black leading-tight md:text-5xl">
              Why Travel With
              <br />
              <span className="text-[#f28c28]">Stranger To Squad?</span>
            </h2>
            <p className="mt-5 max-w-xl leading-8 text-white/55">
              More than sightseeing. It's about the people you meet, the
              experiences you share, and the memories you create.
            </p>

            <div className="mt-9 space-y-7">
              {[
                ["Meet Like-minded People", "Connect with fellow explorers and make new friendships."],
                ["Discover New Destinations", "Explore exciting places and enjoy shared experiences."],
                ["Easy Trip Enquiry", "Send your booking request and our team will guide you through the next steps."],
              ].map(([title, description], index) => (
                <div key={title} className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#f28c28]/50 text-sm font-black text-[#f28c28]">
                    0{index + 1}
                  </div>
                  <div>
                    <h3 className="font-black">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-white/55">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl">
            <img
              src="https://images.unsplash.com/photo-1551632811-561732d1e306?w=1200&auto=format&fit=crop&q=85"
              alt="Group trekking adventure"
              loading="lazy"
              className="h-[450px] w-full object-cover md:h-[600px]"
            />
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-[#111e32] px-5 py-20 text-white md:px-10 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-xs font-black tracking-[0.3em] text-[#f28c28]">
              YOUR JOURNEY STARTS HERE
            </p>
            <h2 className="mt-4 text-3xl font-black md:text-5xl">
              Three Steps To <span className="text-[#f28c28]">Squad Up</span>
            </h2>
          </div>

          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {[
              ["01", "Choose Your Trip", "Explore our upcoming trips and find your favourite destination."],
              ["02", "Send An Enquiry", "Share your details and submit your booking request."],
              ["03", "Get Confirmation", "Our team will contact you with availability and booking details."],
            ].map(([number, title, description]) => (
              <div
                key={number}
                className="border-t border-white/20 pt-7 text-center md:text-left"
              >
                <p className="text-5xl font-black text-[#f28c28]">{number}</p>
                <h3 className="mt-5 text-xl font-black">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/55">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRIP HIGHLIGHTS / GALLERY */}
      <section className="bg-[#0b1424] px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-xs font-black tracking-[0.3em] text-[#f28c28]">
              MOMENTS THAT MATTER
            </p>
            <h2 className="mt-4 text-3xl font-black md:text-5xl">
              Adventure <span className="text-[#f28c28]">In Every Frame</span>
            </h2>
            <p className="mt-4 text-sm text-white/55">
              A glimpse of the experiences waiting for you.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {gallery.map((image) => (
              <div key={image} className="h-64 overflow-hidden rounded-2xl md:h-80">
                <img
                  src={image}
                  alt="Travel inspiration gallery"
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 hover:scale-110"
                />
              </div>
            ))}
          </div>

          <p className="mt-4 text-center text-xs text-white/35">
            Travel inspiration gallery · Replace with actual trip photos as they become available.
          </p>
        </div>
      </section>

      {/* REVIEWS PLACEHOLDER */}
      <section className="bg-[#111e32] px-5 py-16 md:px-10">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-black tracking-[0.3em] text-[#f28c28]">
            SQUAD STORIES
          </p>
          <h2 className="mt-4 text-3xl font-black md:text-4xl">
            Your Story Could Be <span className="text-[#f28c28]">Next.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/55">
            We're excited to share real experiences from our travellers.
            Customer stories will appear here as reviews come in.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="bg-[#0b1424] px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl border border-[#f28c28]/30 bg-[#17243a] px-7 py-14 text-center md:px-16 md:py-20">
          <p className="text-xs font-black tracking-[0.3em] text-[#f28c28]">
            YOUR NEXT ADVENTURE IS CALLING
          </p>
          <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-black leading-tight md:text-6xl">
            Don't Just Travel.
            <br />
            <span className="text-[#f28c28]">Find Your People.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/60 md:text-base">
            Your next favourite destination and your next favourite people
            could be one trip away.
          </p>
          <a
            href="#trips"
            className="mt-9 inline-flex rounded-full bg-[#f28c28] px-9 py-4 text-sm font-black text-[#111827] transition hover:bg-white"
          >
            Find Your Next Trip →
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#070e19] px-5 py-14 text-white md:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 border-b border-white/10 pb-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <h3 className="text-xl font-black tracking-wide">
              STRANGER <span className="text-[#f28c28]">TO SQUAD</span>
            </h3>
            <p className="mt-2 text-[10px] font-bold tracking-[0.3em] text-white/40">
              MEET · EXPLORE · BELONG
            </p>
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/50">
              Bringing people together through travel, adventure, and
              unforgettable group experiences.
            </p>
            <a
              href="https://www.instagram.com/Stranger.2.squad/"
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex text-sm font-bold text-[#f28c28] hover:text-white"
            >
              Instagram ↗
            </a>
          </div>

          <div>
            <h4 className="font-black text-[#f28c28]">Explore</h4>
            <div className="mt-5 flex flex-col gap-3 text-sm text-white/55">
              <a href="#home" className="hover:text-white">Home</a>
              <a href="#trips" className="hover:text-white">Upcoming Trips</a>
              <a href="#destinations" className="hover:text-white">Destinations</a>
              <a href="#activities" className="hover:text-white">Activities</a>
            </div>
          </div>

          <div>
            <h4 className="font-black text-[#f28c28]">Contact</h4>
            <div className="mt-5 flex flex-col gap-3 text-sm text-white/55">
              <a
                href="https://wa.me/919087899145"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                WhatsApp: 9087899145
              </a>
              <a
                href="mailto:enquiry@Strangertosquad.com"
                className="hover:text-white"
              >
                enquiry@Strangertosquad.com
              </a>
              <a
                href="https://www.instagram.com/Stranger.2.squad/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>

        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 pt-7 text-xs text-white/35 md:flex-row">
          <p>© 2026 Stranger To Squad. All rights reserved.</p>
          <p>Made for explorers. Built for connections.</p>
        </div>
      </footer>
    </main>
  );
}
