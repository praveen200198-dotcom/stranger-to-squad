
"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

function formatPrice(value) {
  const amount = Number(String(value ?? "").replace(/[₹,\s]/g, ""));
  if (!Number.isFinite(amount)) return value || "Contact us";
  return `₹${amount.toLocaleString("en-IN")}`;
}

function formatDate(value) {
  if (!value) return "Date to be announced";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function toList(value) {
  if (!value) return [];
  if (Array.isArray(value)) return value.filter(Boolean);

  try {
    const parsed = JSON.parse(value);
    if (Array.isArray(parsed)) return parsed.filter(Boolean);
  } catch {}

  return String(value)
    .split(/\n|,|;/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export default function TripDetailsPage() {
  const params = useParams();
  const slug = params.slug;

  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadTrip() {
      try {
        const response = await fetch("/api/bookings?type=trips", {
          cache: "no-store",
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Unable to load trip");
        }

        const foundTrip = (result.trips || []).find(
          (item) =>
            item.slug === slug &&
            String(item.status || "").trim().toLowerCase() === "active"
        );

        if (!foundTrip) {
          setError("This trip is currently unavailable.");
        } else {
          setTrip(foundTrip);
        }
      } catch (err) {
        setError(err.message || "Unable to load trip details");
      } finally {
        setLoading(false);
      }
    }

    if (slug) loadTrip();
  }, [slug]);

  const bookingLink = trip
    ? `/booking?destination=${encodeURIComponent(trip.slug)}`
    : "/booking";

  const whatsappMessage = trip
    ? `Hi Stranger To Squad! I am interested in booking ${trip.tripName} to ${trip.destination}. Please share more details about the trip, availability and booking process.`
    : "Hi Stranger To Squad! I would like to know more about your trips.";

  const whatsappLink = `https://wa.me/919087899145?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0b1424] text-white">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-white/10 border-t-[#f28c28]" />
          <p className="mt-5 font-bold text-[#f28c28]">
            Preparing Your Adventure...
          </p>
        </div>
      </main>
    );
  }

  if (!trip) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#0b1424] px-6 text-center text-white">
        <p className="font-bold tracking-[0.3em] text-[#f28c28]">
          Stranger To Squad
        </p>
        <h1 className="mt-6 text-4xl font-black">Trip Not Available</h1>
        <p className="mt-4 text-white/50">{error}</p>
        <Link
          href="/"
          className="mt-8 rounded-full bg-[#f28c28] px-8 py-4 font-black text-[#101827]"
        >
          BACK TO HOME ↗
        </Link>
      </main>
    );
  }

  const seatCount = Number(trip.availableSeats);
  const seatsAvailable = Number.isFinite(seatCount) ? seatCount : null;

  const itinerary = toList(trip.itinerary);
  const inclusions = toList(trip.inclusions);
  const exclusions = toList(trip.exclusions);
  const highlights = toList(trip.highlights);
  const gallery = toList(trip.gallery);

  return (
    <main className="min-h-screen bg-[#0b1424] pb-20 text-white md:pb-0">

      {/* NAVBAR */}
      <header className="absolute left-0 right-0 top-0 z-40 border-b border-white/10 bg-[#0b1424]/75 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-10">
          <Link href="/" className="leading-tight">
            <span className="block text-lg font-black tracking-widest">
              Stranger <span className="text-[#f28c28]">TO SQUAD</span>
            </span>
            <span className="mt-1 block text-[9px] tracking-[0.3em] text-white/50">
              MEET · EXPLORE · BELONG
            </span>
          </Link>

          <Link
            href="/"
            className="text-sm font-semibold text-white/75 transition hover:text-[#f28c28]"
          >
            ← Back to Home
          </Link>
        </nav>
      </header>

      {/* HERO BANNER */}
      <section className="relative flex min-h-[650px] items-end overflow-hidden bg-[#111e32] md:min-h-[760px]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url("${trip.image || "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600"}")`,
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#07101d]/95 via-[#07101d]/65 to-[#07101d]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b1424] via-transparent to-[#0b1424]/30" />

        <div className="relative mx-auto w-full max-w-7xl px-5 pb-20 pt-40 md:px-10 md:pb-28">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-3 rounded-full border border-[#f28c28]/40 bg-[#f28c28]/10 px-5 py-3 text-xs font-black tracking-[0.2em] text-[#f28c28]">
              <span className="h-2 w-2 rounded-full bg-[#f28c28]" />
              YOUR NEXT ADVENTURE
            </div>

            <p className="mt-8 text-sm font-bold uppercase tracking-[0.3em] text-[#f28c28]">
              DISCOVER {trip.destination}
            </p>

            <h1 className="mt-4 text-5xl font-black leading-tight text-white sm:text-6xl md:text-8xl">
              {trip.tripName}
            </h1>

            <p className="mt-5 text-xl font-semibold text-white/80 md:text-2xl">
              📍 {trip.destination}
            </p>

            <p className="mt-6 max-w-xl text-base leading-8 text-white/70 md:text-lg">
              {trip.description ||
                `Discover ${trip.destination}, meet new people and create unforgettable memories with your travel squad.`}
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href={bookingLink}
                className="rounded-full bg-[#f28c28] px-9 py-4 text-sm font-black text-[#101827] transition hover:bg-white"
              >
                BOOK THIS ADVENTURE ↗
              </Link>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-green-600 px-9 py-4 text-sm font-black text-white transition hover:bg-green-500"
              >
                CHAT ON WHATSAPP ↗
              </a>

              <a
                href="#overview"
                className="rounded-full border border-white/50 bg-white/10 px-9 py-4 text-sm font-bold text-white transition hover:border-[#f28c28] hover:text-[#f28c28]"
              >
                EXPLORE DETAILS ↓
              </a>
            </div>

            <div className="mt-14 flex flex-wrap gap-10 border-t border-white/20 pt-7">
              <div>
                <p className="text-xs text-white/50">TRAVEL DATE</p>
                <p className="mt-2 font-bold">{formatDate(trip.travelDate)}</p>
              </div>

              <div>
                <p className="text-xs text-white/50">STARTING PRICE</p>
                <p className="mt-2 text-xl font-black text-[#f28c28]">
                  {formatPrice(trip.price)}
                </p>
              </div>

              <div>
                <p className="text-xs text-white/50">AVAILABLE SEATS</p>
                <p className="mt-2 font-bold">
                  {seatsAvailable ?? "Contact us"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OVERVIEW */}
      <section
        id="overview"
        className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-[1.4fr_.8fr] md:px-10 md:py-28"
      >
        <div>
          <p className="text-xs font-black tracking-[0.3em] text-[#f28c28]">
            DISCOVER THE DESTINATION
          </p>

          <h2 className="mt-5 text-4xl font-black leading-tight md:text-5xl">
            YOUR NEXT
            <br />
            <span className="text-[#f28c28]">GREAT ESCAPE.</span>
          </h2>

          <p className="mt-8 max-w-2xl text-base leading-8 text-white/60">
            {trip.description ||
              `Get ready to explore ${trip.destination}. Join our travel community and experience a journey filled with new places and new connections.`}
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-[#111e32] p-6">
              <span className="text-3xl">🌄</span>
              <h3 className="mt-4 text-lg font-black">
                Explore Beautiful Places
              </h3>
              <p className="mt-2 text-sm leading-6 text-white/50">
                Discover the destination and enjoy the journey.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111e32] p-6">
              <span className="text-3xl">🤝</span>
              <h3 className="mt-4 text-lg font-black">Meet New People</h3>
              <p className="mt-2 text-sm leading-6 text-white/50">
                Connect with fellow travellers and make memories together.
              </p>
            </div>
          </div>
        </div>

        {/* PRICE CARD */}
        <aside className="h-fit rounded-3xl border border-white/10 bg-[#111e32] p-8 shadow-xl md:sticky md:top-8">
          <p className="text-xs font-black tracking-[0.25em] text-[#f28c28]">
            YOUR TRIP AT A GLANCE
          </p>

          <p className="mt-7 text-sm text-white/50">
            Starting price per person
          </p>

          <h3 className="mt-2 text-4xl font-black text-[#f28c28]">
            {formatPrice(trip.price)}
          </h3>

          <div className="my-7 h-px bg-white/10" />

          <div className="space-y-5 text-sm">
            <div className="flex justify-between gap-4">
              <span className="text-white/50">Destination</span>
              <span className="text-right font-bold">{trip.destination}</span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="text-white/50">Travel Date</span>
              <span className="text-right font-bold">
                {formatDate(trip.travelDate)}
              </span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="text-white/50">Available Seats</span>
              <span className="font-bold">
                {seatsAvailable ?? "Contact us"}
              </span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="text-white/50">Trip Status</span>
              <span className="font-bold text-green-400">{trip.status}</span>
            </div>
          </div>

          <Link
            href={bookingLink}
            className="mt-9 flex w-full justify-center rounded-full bg-[#f28c28] px-6 py-4 text-sm font-black text-[#101827] transition hover:bg-white"
          >
            ENQUIRE & BOOK NOW ↗
          </Link>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex w-full justify-center rounded-full bg-green-600 px-6 py-4 text-sm font-black text-white transition hover:bg-green-500"
          >
            WHATSAPP ENQUIRY ↗
          </a>

          <p className="mt-5 text-center text-xs leading-5 text-white/40">
            Submit your enquiry. Our team will contact you about availability
            and next steps.
          </p>
        </aside>
      </section>

      {/* ITINERARY */}
      {itinerary.length > 0 && (
        <section className="bg-[#111e32] px-5 py-20 md:px-10 md:py-28">
          <div className="mx-auto max-w-7xl">
            <p className="text-xs font-black tracking-[0.3em] text-[#f28c28]">
              YOUR JOURNEY
            </p>

            <h2 className="mt-4 text-3xl font-black md:text-5xl">
              Trip <span className="text-[#f28c28]">Itinerary</span>
            </h2>

            <div className="mt-12 max-w-4xl space-y-5">
              {itinerary.map((item, index) => (
                <div
                  key={index}
                  className="flex gap-5 rounded-2xl border border-white/10 bg-[#0b1424] p-6"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f28c28] font-black text-[#101827]">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div className="pt-2">
                    <p className="text-xs font-bold tracking-widest text-[#f28c28]">
                      DAY {index + 1}
                    </p>
                    <p className="mt-2 leading-7 text-white/80">{item}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* HIGHLIGHTS */}
      {highlights.length > 0 && (
        <section className="px-5 py-20 md:px-10 md:py-28">
          <div className="mx-auto max-w-7xl">
            <p className="text-xs font-black tracking-[0.3em] text-[#f28c28]">
              WHAT MAKES IT SPECIAL
            </p>

            <h2 className="mt-4 text-3xl font-black md:text-5xl">
              Trip <span className="text-[#f28c28]">Highlights</span>
            </h2>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {highlights.map((item, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-white/10 bg-[#111e32] p-6"
                >
                  <span className="text-2xl text-[#f28c28]">✦</span>
                  <p className="mt-4 font-semibold leading-7 text-white/80">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* INCLUSIONS AND EXCLUSIONS */}
      {(inclusions.length > 0 || exclusions.length > 0) && (
        <section className="bg-[#111e32] px-5 py-20 md:px-10 md:py-28">
          <div className="mx-auto max-w-7xl">
            <p className="text-xs font-black tracking-[0.3em] text-[#f28c28]">
              KNOW BEFORE YOU GO
            </p>

            <h2 className="mt-4 text-3xl font-black md:text-5xl">
              What's <span className="text-[#f28c28]">Included?</span>
            </h2>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {inclusions.length > 0 && (
                <div className="rounded-3xl border border-green-400/20 bg-[#0b1424] p-7">
                  <h3 className="text-xl font-black text-green-400">
                    ✓ Inclusions
                  </h3>

                  <ul className="mt-6 space-y-4">
                    {inclusions.map((item, index) => (
                      <li
                        key={index}
                        className="flex gap-3 text-sm leading-6 text-white/75"
                      >
                        <span className="text-green-400">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {exclusions.length > 0 && (
                <div className="rounded-3xl border border-red-400/20 bg-[#0b1424] p-7">
                  <h3 className="text-xl font-black text-red-400">
                    ✕ Exclusions
                  </h3>

                  <ul className="mt-6 space-y-4">
                    {exclusions.map((item, index) => (
                      <li
                        key={index}
                        className="flex gap-3 text-sm leading-6 text-white/75"
                      >
                        <span className="text-red-400">✕</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* GALLERY */}
      {gallery.length > 0 && (
        <section className="px-5 py-20 md:px-10 md:py-28">
          <div className="mx-auto max-w-7xl">
            <p className="text-xs font-black tracking-[0.3em] text-[#f28c28]">
              SEE THE EXPERIENCE
            </p>

            <h2 className="mt-4 text-3xl font-black md:text-5xl">
              Trip <span className="text-[#f28c28]">Gallery</span>
            </h2>

            <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
              {gallery.map((image, index) => (
                <div
                  key={index}
                  className="h-52 overflow-hidden rounded-2xl md:h-72"
                >
                  <img
                    src={image}
                    alt={`${trip.tripName} gallery ${index + 1}`}
                    className="h-full w-full object-cover transition duration-500 hover:scale-110"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SQUAD EXPERIENCE */}
      <section className="bg-[#111e32] px-5 py-20 text-white md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-black tracking-[0.3em] text-[#f28c28]">
            THE SQUAD EXPERIENCE
          </p>

          <h2 className="mt-5 text-4xl font-black md:text-6xl">
            MORE THAN A TRIP.
            <br />
            <span className="text-[#f28c28]">IT'S A CONNECTION.</span>
          </h2>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: "✦",
                title: "Discover",
                text: "Explore a new destination and enjoy different experiences.",
              },
              {
                icon: "🤝",
                title: "Connect",
                text: "Meet fellow travellers and build new friendships.",
              },
              {
                icon: "♡",
                title: "Remember",
                text: "Create stories and memories worth sharing.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-white/10 bg-[#0b1424] p-8"
              >
                <span className="text-4xl text-[#f28c28]">{item.icon}</span>
                <h3 className="mt-6 text-2xl font-black">{item.title}</h3>
                <p className="mt-4 leading-7 text-white/55">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOOKING CTA */}
      <section className="px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-5xl rounded-3xl border border-[#f28c28]/30 bg-[#17243a] px-7 py-16 text-center md:px-16">
          <p className="text-xs font-black tracking-[0.3em] text-[#f28c28]">
            YOUR NEXT STORY STARTS HERE
          </p>

          <h2 className="mt-6 text-4xl font-black md:text-6xl">
            READY TO
            <br />
            <span className="text-[#f28c28]">JOIN THE SQUAD?</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-8 text-white/55">
            Come as a stranger, discover a new destination and leave with
            memories and friendships.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href={bookingLink}
              className="inline-flex rounded-full bg-[#f28c28] px-10 py-5 text-sm font-black text-[#101827] transition hover:bg-white"
            >
              SUBMIT YOUR TRIP ENQUIRY ↗
            </Link>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-full bg-green-600 px-10 py-5 text-sm font-black text-white transition hover:bg-green-500"
            >
              CHAT WITH US ↗
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#070e19] px-5 py-12 text-white md:px-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row">
          <div>
            <p className="text-xl font-black tracking-widest">
              Stranger <span className="text-[#f28c28]">TO SQUAD</span>
            </p>
            <p className="mt-3 text-xs tracking-wider text-white/40">
              MEET · EXPLORE · BELONG
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-sm text-white/60">
            <Link href="/" className="hover:text-[#f28c28]">Home</Link>
            <Link href="/#trips" className="hover:text-[#f28c28]">Explore Trips</Link>
            <Link href="/booking" className="hover:text-[#f28c28]">Booking</Link>
            <a
              href="https://www.instagram.com/Stranger.2.squad/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#f28c28]"
            >
              Instagram
            </a>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-green-400"
            >
              WhatsApp
            </a>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-7 text-center text-xs text-white/35">
          © {new Date().getFullYear()} Stranger To Squad. MEET. EXPLORE. BELONG.
        </div>
      </footer>

      {/* MOBILE BOOKING BAR */}
      <div className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-between border-t border-white/10 bg-[#111e32] p-4 shadow-2xl md:hidden">
        <div>
          <p className="text-xs text-white/50">Starting from</p>
          <p className="text-xl font-black text-[#f28c28]">
            {formatPrice(trip.price)}
          </p>
        </div>

        <div className="flex gap-2">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp enquiry"
            className="rounded-full bg-green-600 px-4 py-3 text-sm font-black text-white"
          >
            WA
          </a>

          <Link
            href={bookingLink}
            className="rounded-full bg-[#f28c28] px-6 py-3 text-sm font-black text-[#101827]"
          >
            BOOK NOW ↗
          </Link>
        </div>
      </div>
    </main>
  );
}
