
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const INSTAGRAM_URL = "https://www.instagram.com/strangers.2.squad/";
const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61597890053013";

const destinations = [
  { name: "Munnar", label: "Hill Station", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85" },
  { name: "Ooty", label: "Nature Escape", image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85" },
  { name: "Kodaikanal", label: "Mountain Views", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85" },
  { name: "Pondicherry", label: "Beach Escape", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=85" },
  { name: "Yercaud", label: "Forest Retreat", image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=85" },
  { name: "Coorg", label: "Green Getaway", image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=85" },
];

const activities = [
  { icon: "🥾", title: "Trekking", description: "Discover scenic trails and beautiful mountain views.", image: "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1000&q=85" },
  { icon: "🏕️", title: "Camping", description: "Enjoy nights under the stars with your squad.", image: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=1000&q=85" },
  { icon: "📸", title: "Sightseeing", description: "Explore new places and capture special moments.", image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1000&q=85" },
  { icon: "🎉", title: "Group Fun", description: "Meet new people and make lasting friendships.", image: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1000&q=85" },
];

const benefits = [
  {
    title: "Meet New People",
    description: "Connect with travellers and make new friends.",
    details: "Travel is more exciting when you meet new people. Join our group trips, connect with like-minded travellers, share experiences and build friendships that can last beyond the journey.",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "Explore Together",
    description: "Discover beautiful destinations as a group.",
    details: "Discover beautiful destinations with a group of travel enthusiasts. Explore new places, experience local culture, enjoy scenic views and create wonderful memories together.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "Easy Communication",
    description: "Stay connected with the trip team.",
    details: "Get important trip updates and travel information from our team. Stay connected before and during your journey so you know where to go, what to expect and how to get assistance.",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "Memorable Moments",
    description: "Create stories worth remembering.",
    details: "From beautiful destinations to unexpected adventures, every trip gives you moments to remember. Capture photographs, share laughter and return home with stories worth telling.",
    image: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1200&q=85",
  },
];

const footerActivities = [
  ["City Tour", "city-tour"],
  ["Trekking", "trekking"],
  ["Jungle Safari", "jungle-safari"],
  ["Cycling", "cycling"],
  ["Hiking", "hiking"],
  ["Boating", "boating"],
];

const footerTripTypes = [
  ["Nature Friendly", "nature-friendly"],
  ["Budget Travel", "budget-travel"],
  ["Cultural", "cultural"],
  ["Child-friendly", "child-friendly"],
  ["High Altitude", "high-altitude"],
  ["Dog-friendly", "dog-friendly"],
];

function SectionTitle({
  eyebrow,
  title,
  highlight,
  description,
  center = false,
  light = false,
}) {
  return (
    <div className={`${center ? "text-center" : ""} mb-7`}>
      {eyebrow && (
        <p className="mb-2 text-[10px] font-black uppercase tracking-[0.28em] text-[#a84627]">
          — {eyebrow} —
        </p>
      )}

      <h2
        className={`font-serif text-3xl font-bold leading-tight md:text-5xl ${
          light ? "text-[#f8edda]" : "text-[#24251d]"
        }`}
      >
        {title}{" "}
        {highlight && (
          <span className="italic text-[#a84627]">{highlight}</span>
        )}
      </h2>

      {description && (
        <p
          className={`mt-3 max-w-2xl text-sm leading-7 md:text-base ${
            center ? "mx-auto" : ""
          } ${light ? "text-[#e5d7bd]" : "text-[#665c4d]"}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

function ImageFallback({ src, alt, className = "" }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className={`${className} flex items-center justify-center bg-[#d8c5a4] text-5xl`}>
        🏔️
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}

function VintageButton({ href, children }) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center rounded-full border border-[#9e3e20] bg-[#a84627] px-6 py-3 text-sm font-bold text-[#fff4df] shadow-md transition duration-300 hover:bg-[#78331e]"
    >
      {children}
    </a>
  );
}

export default function HomePage() {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mobileMenu, setMobileMenu] = useState(false);

  const [email, setEmail] = useState("");
  const [newsletterMessage, setNewsletterMessage] = useState("");
  const [newsletterLoading, setNewsletterLoading] = useState(false);

  const [selectedBenefit, setSelectedBenefit] = useState(null);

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
          const tripList = Array.isArray(result.trips)
            ? result.trips
            : [];

          setTrips(
            tripList.filter(
              (trip) =>
                String(trip.status || "Active").toLowerCase() === "active"
            )
          );
        }
      } catch (error) {
        console.error("Trip loading error:", error);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadTrips();

    return () => {
      active = false;
    };
  }, []);

  const upcomingTrips = trips.slice(0, 3);

  // NEWSLETTER SUBSCRIPTION
  const handleNewsletter = async (event) => {
    event.preventDefault();

    if (!email.trim()) {
      setNewsletterMessage("Please enter your email address.");
      return;
    }

    setNewsletterLoading(true);
    setNewsletterMessage("");

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          action: "subscribeNewsletter",
          email: email.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Subscription failed.");
      }

      setNewsletterMessage(result.message);
      setEmail("");
    } catch (error) {
      console.error("Newsletter error:", error);
      setNewsletterMessage(
        error.message || "Unable to subscribe. Please try again."
      );
    } finally {
      setNewsletterLoading(false);
    }
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#f4e8d0] text-[#29271f]">

      {/* ANNOUNCEMENT */}
      <div className="bg-[#26382c] px-4 py-2 text-center text-[10px] font-bold tracking-[0.25em] text-[#f5dfb4]">
        STRANGER TO SQUAD · MEET · EXPLORE · BELONG
      </div>

      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-[#b99a6b]/50 bg-[#f5e9d3]/95 shadow-sm backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-10">

          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#a84627] bg-[#a84627] font-serif text-xl font-bold text-[#fff1d6]">
              SS
            </div>

            <div>
              <h1 className="font-serif text-lg font-black tracking-wide text-[#28271f] md:text-xl">
                STRANGER <span className="text-[#a84627]">TO SQUAD</span>
              </h1>

              <p className="text-[9px] font-bold tracking-[0.25em] text-[#75654e]">
                MEET · EXPLORE · BELONG
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 lg:flex">
            {[
              ["Home", "#home"],
              ["About", "#about"],
              ["All Trips", "/trips"],
              ["Destinations", "#destinations"],
              ["Activities", "#activities"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="text-xs font-bold text-[#423b30] transition hover:text-[#a84627]"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <VintageButton href="#trips">Explore Trips →</VintageButton>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenu(!mobileMenu)}
            className="rounded-lg border border-[#a84627]/50 px-3 py-2 text-xl text-[#78331e] lg:hidden"
            aria-label="Toggle navigation"
          >
            ☰
          </button>
        </div>

        {mobileMenu && (
          <div className="border-t border-[#b99a6b]/50 bg-[#f5e9d3] px-5 py-5 lg:hidden">
            <nav className="flex flex-col gap-4">
              {[
                ["Home", "#home"],
                ["About", "#about"],
                ["All Trips", "/trips"],
                ["Destinations", "#destinations"],
                ["Activities", "#activities"],
                ["Contact", "#contact"],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  onClick={() => setMobileMenu(false)}
                  className="text-sm font-bold text-[#423b30] hover:text-[#a84627]"
                >
                  {label}
                </a>
              ))}

              <a
                href="#trips"
                onClick={() => setMobileMenu(false)}
                className="rounded-full bg-[#a84627] px-6 py-3 text-center text-sm font-bold text-[#fff1d6]"
              >
                Explore Trips
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* HERO */}
      <section
        id="home"
        className="relative flex min-h-[560px] items-center bg-cover bg-center px-5 py-20 md:min-h-[620px] md:px-10"
        style={{
          backgroundImage:
            "linear-gradient(90deg,rgba(28,31,25,.78),rgba(28,31,25,.35),rgba(28,31,25,.08)),url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2000&q=90')",
        }}
      >
        <div className="mx-auto w-full max-w-7xl">
          <div className="max-w-2xl">
            <p className="mb-5 text-xs font-black uppercase tracking-[0.3em] text-[#f3cf8b]">
              YOUR NEXT ADVENTURE STARTS HERE
            </p>

            <h2 className="font-serif text-5xl font-black leading-[1.08] text-[#fff1d6] md:text-7xl">
              Come as Strangers,
              <br />
              Leave as <span className="italic text-[#e68b5e]">a Squad.</span>
            </h2>

            <p className="mt-6 max-w-xl font-serif text-base leading-8 text-[#f7e9d0] md:text-lg">
              Meet new people, explore amazing places and create unforgettable
              memories together. Your next adventure starts with us.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <VintageButton href="#trips">
                Explore Upcoming Trips
              </VintageButton>

              <Link
                href="/about"
                className="inline-flex items-center justify-center rounded-full border border-[#f5dfb4] px-6 py-3 text-sm font-bold text-[#fff1d6] transition hover:bg-[#f5dfb4] hover:text-[#29271f]"
              >
                Discover Our Story
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-5 right-6 hidden rotate-12 rounded-full border border-[#f5dfb4]/70 p-4 font-serif text-xs text-[#f5dfb4] md:block">
          EXPLORE<br />THE WORLD<br />✦ 2026 ✦
        </div>
      </section>

      {/* INTRO STRIP */}
      <section className="border-b border-[#c6ad82] bg-[#e9d8b8] px-5 py-7">
        <div className="mx-auto grid max-w-7xl gap-5 text-center sm:grid-cols-3">
          {[["♧", "Meet New People"], ["⌁", "Explore New Places"], ["◎", "Create Memories"]].map(([icon, label]) => (
            <div
              key={label}
              className="flex items-center justify-center gap-3 font-serif text-lg font-bold text-[#453a2a]"
            >
              <span className="text-3xl text-[#a84627]">{icon}</span>
              {label}
            </div>
          ))}
        </div>
      </section>

      {/* TRAVEL STATISTICS */}
      <section className="border-b border-[#c6ad82] bg-[#f4e8d0] px-5 py-14 md:px-10 md:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-10 text-center md:grid-cols-4">

          <div className="group">
            <p className="font-serif text-4xl font-black text-[#a84627] transition duration-300 group-hover:scale-110 md:text-5xl">
              500+
            </p>
            <h3 className="mt-3 font-serif text-base font-bold text-[#302b21] md:text-lg">
              Trips Organized
            </h3>
            <p className="mt-1 text-xs text-[#75654e]">
              Trips organized by our team
            </p>
          </div>

          <div className="group">
            <p className="font-serif text-4xl font-black text-[#a84627] transition duration-300 group-hover:scale-110 md:text-5xl">
              5000+
            </p>
            <h3 className="mt-3 font-serif text-base font-bold text-[#302b21] md:text-lg">
              Happy Travellers
            </h3>
            <p className="mt-1 text-xs text-[#75654e]">
              Travellers who journeyed with us
            </p>
          </div>

          <div className="group">
            <p className="font-serif text-4xl font-black text-[#a84627] transition duration-300 group-hover:scale-110 md:text-5xl">
              500+
            </p>
            <h3 className="mt-3 font-serif text-base font-bold text-[#302b21] md:text-lg">
              Destinations
            </h3>
            <p className="mt-1 text-xs text-[#75654e]">
              Places explored by our community
            </p>
          </div>

          <div className="group">
            <p className="font-serif text-4xl font-black text-[#a84627] transition duration-300 group-hover:scale-110 md:text-5xl">
              24/7
            </p>
            <h3 className="mt-3 font-serif text-base font-bold text-[#302b21] md:text-lg">
              Travel Support
            </h3>
            <p className="mt-1 text-xs text-[#75654e]">
              Assistance whenever you need us
            </p>
          </div>

        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="bg-[#f4e8d0] px-5 py-16 md:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">

          <div className="rotate-[-2deg] rounded-lg border-[10px] border-[#fff5e2] bg-[#fff5e2] p-2 shadow-xl">
            <ImageFallback
              src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=85"
              alt="Friends travelling together"
              className="h-[280px] w-full object-cover md:h-[390px]"
            />

            <p className="mt-3 text-center font-serif text-sm italic text-[#65543c]">
              Adventures are better together.
            </p>
          </div>

          <div>
            <SectionTitle
              eyebrow="WHO WE ARE"
              title="More Than"
              highlight="Just A Trip"
              description="We bring people together through shared journeys, exciting destinations and unforgettable group experiences."
            />

            <p className="font-serif text-sm leading-8 text-[#5d5344] md:text-base">
              Stranger To Squad is a travel community built for people who
              love exploring. Whether you come alone or with friends, you get
              an opportunity to meet like-minded travellers and experience
              something new.
            </p>

            <div className="mt-7">
              <Link
                href="/about"
                className="inline-flex rounded-full bg-[#a84627] px-6 py-3 text-sm font-bold text-[#fff4df] transition hover:bg-[#78331e]"
              >
                Discover Our Story
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* UPCOMING TRIPS */}
      <section
        id="trips"
        className="scroll-mt-24 border-y border-[#a88d61] bg-[#293a2e] px-5 py-16 md:px-10"
      >
        <div className="mx-auto max-w-7xl">

          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionTitle
              eyebrow="TRAVEL WITH US"
              title="Upcoming"
              highlight="Trips"
              description="Discover exciting trips and find your next travel experience."
              light
            />

            <Link
              href="/trips"
              className="mb-7 inline-flex w-fit rounded-full border border-[#e6c68e] px-6 py-3 text-sm font-bold text-[#f5dfb4] transition hover:bg-[#e6c68e] hover:text-[#293a2e]"
            >
              View All Trips
            </Link>
          </div>

          {loading ? (
            <div className="py-12 text-center font-serif text-[#e6d7bd]">
              Loading upcoming trips...
            </div>
          ) : upcomingTrips.length === 0 ? (
            <div className="rounded-2xl border border-[#d2b98b]/40 bg-[#1e3025] px-6 py-12 text-center">
              <p className="font-serif text-xl font-bold text-[#f5dfb4]">
                New adventures are coming soon!
              </p>

              <p className="mt-2 text-sm text-[#d4c5a8]">
                Stay connected with us for upcoming trips.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {upcomingTrips.map((trip, index) => (
                <article
                  key={trip.id || trip.tripId || trip.tripName || index}
                  className="overflow-hidden rounded-xl border border-[#e2c99a]/50 bg-[#f5e9d3] shadow-lg transition duration-300 hover:-translate-y-1"
                >
                  <div className="relative h-52 overflow-hidden">
                    <ImageFallback
                      src={trip.image || trip.imageUrl || trip.tripImage || ""}
                      alt={trip.tripName || "Travel destination"}
                      className="h-full w-full object-cover transition duration-700 hover:scale-105"
                    />

                    <span className="absolute left-4 top-4 rounded-full bg-[#e9c37e] px-4 py-2 text-xs font-black text-[#392d1e]">
                      Upcoming Trip
                    </span>
                  </div>

                  <div className="p-5 text-[#302b21]">
                    <h3 className="font-serif text-xl font-black">
                      {trip.tripName || trip.name || "Adventure Trip"}
                    </h3>

                    <div className="mt-3 space-y-2 text-sm text-[#665a47]">
                      <p>📍 {trip.destination || "Destination"}</p>
                      <p>📅 {trip.travelDate || trip.date || "Date to be announced"}</p>
                      <p>₹ {trip.price || trip.tripPrice || "Contact us"}</p>
                    </div>

                    <Link
                      href={`/trips/${trip.slug || trip.tripId || ""}`}
                      className="mt-5 inline-flex w-full justify-center rounded-full bg-[#a84627] px-5 py-3 text-sm font-bold text-[#fff1d6] transition hover:bg-[#78331e]"
                    >
                      View Trip Details
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* DESTINATIONS */}
      <section id="destinations" className="bg-[#f4e8d0] px-5 py-16 md:px-10">
        <div className="mx-auto max-w-7xl">

          <SectionTitle
            eyebrow="GET INSPIRED"
            title="Popular"
            highlight="Destinations"
            description="From peaceful hills to beautiful beaches, find a place that inspires you."
          />

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {destinations.map((place) => (
              <div
                key={place.name}
                className="group relative h-[210px] overflow-hidden rounded-xl border-[5px] border-[#fff4df] shadow-md"
              >
                <ImageFallback
                  src={place.image}
                  alt={place.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#171c15]/85 via-transparent to-transparent" />

                <div className="absolute bottom-4 left-3 right-3">
                  <h3 className="font-serif text-lg font-black text-white">
                    {place.name}
                  </h3>
                  <p className="text-[11px] text-[#f5dfb4]">{place.label}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ACTIVITIES */}
      <section id="activities" className="bg-[#293a2e] px-5 py-16 md:px-10">
        <div className="mx-auto max-w-7xl">

          <SectionTitle
            eyebrow="MAKE EVERY MOMENT COUNT"
            title="Experiences"
            highlight="Together"
            description="Every journey brings a new destination, a new experience and a chance to meet your next travel buddies."
            center
            light
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {activities.map((activity) => (
              <article
                key={activity.title}
                className="group overflow-hidden rounded-xl border-[5px] border-[#f2dfbd] bg-[#f2dfbd] shadow-lg"
              >
                <div className="relative h-48 overflow-hidden">
                  <ImageFallback
                    src={activity.image}
                    alt={activity.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                </div>

                <div className="p-5 text-center text-[#302b21]">
                  <span className="text-3xl">{activity.icon}</span>
                  <h3 className="mt-2 font-serif text-xl font-black">
                    {activity.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#665a47]">
                    {activity.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* WHY TRAVEL WITH US */}
      <section className="bg-[#f4e8d0] px-5 py-16 md:px-10">
        <div className="mx-auto max-w-7xl">

          <SectionTitle
            eyebrow="THE SQUAD DIFFERENCE"
            title="Why Travel"
            highlight="With Us?"
            description="A journey is better when shared with the right people."
            center
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((item) => (
              <button
                type="button"
                key={item.title}
                onClick={() => setSelectedBenefit(item)}
                className="group overflow-hidden rounded-xl border border-[#b99a6b] bg-[#fff5e2] text-left shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#a84627]"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

                  <span className="absolute bottom-3 right-3 rounded-full bg-[#f4e8d0] px-3 py-1 text-xs font-bold text-[#78331e]">
                    View Details →
                  </span>
                </div>

                <div className="px-4 py-5 text-center">
                  <h3 className="font-serif text-lg font-black text-[#302b21]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#665a47]">
                    {item.description}
                  </p>
                </div>
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* BENEFIT DETAILS POPUP */}
      {selectedBenefit && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4"
          onClick={() => setSelectedBenefit(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="benefit-popup-title"
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border-4 border-[#e9d8b8] bg-[#f5e9d3] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedBenefit(null)}
              aria-label="Close details"
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#281707]/90 text-2xl text-white transition hover:bg-[#a84627]"
            >
              ×
            </button>

            <img
              src={selectedBenefit.image}
              alt={selectedBenefit.title}
              className="h-56 w-full object-cover sm:h-72"
            />

            <div className="p-6 sm:p-8">
              <p className="text-[10px] font-black uppercase tracking-[0.28em] text-[#a84627]">
                THE SQUAD DIFFERENCE
              </p>

              <h2
                id="benefit-popup-title"
                className="mt-2 font-serif text-2xl font-black text-[#302b21] sm:text-3xl"
              >
                {selectedBenefit.title}
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#665a47] sm:text-base">
                {selectedBenefit.details}
              </p>

              <button
                type="button"
                onClick={() => setSelectedBenefit(null)}
                className="mt-6 rounded-full bg-[#a84627] px-7 py-3 text-sm font-bold text-[#fff1d6] transition hover:bg-[#78331e]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* COMMUNITY CTA */}
      <section
        className="relative bg-cover bg-center px-5 py-20 md:px-10"
        style={{
          backgroundImage:
            "linear-gradient(90deg,rgba(24,35,27,.82),rgba(24,35,27,.55)),url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-xs font-black uppercase tracking-[0.3em] text-[#f3cf8b]">
            YOUR PEOPLE ARE WAITING
          </p>

          <h2 className="mx-auto mt-4 max-w-4xl font-serif text-3xl font-black text-[#fff1d6] md:text-5xl">
            Your next favourite destination and your next favourite people are waiting.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl font-serif text-sm leading-7 text-[#f2e3c8] md:text-base">
            Don't wait for the perfect time. Find your next adventure and become part of the squad.
          </p>

          <div className="mt-8">
            <VintageButton href="#trips">
              Find Your Next Trip
            </VintageButton>
          </div>
        </div>
      </section>

      {/* NEWSLETTER AND CONTACT */}
      <section className="bg-[#e9d8b8] px-5 py-14 md:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2">

          {/* NEWSLETTER */}
          <div className="rounded-xl border border-[#b99a6b] bg-[#f7ecd7] p-7 shadow-sm">
            <p className="text-xs font-black uppercase tracking-[0.25em] text-[#a84627]">
              STAY IN THE LOOP
            </p>

            <h2 className="mt-3 font-serif text-2xl font-black text-[#302b21]">
              Get updates on upcoming adventures.
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#665a47]">
              Be the first to know about new trips, destinations and squad experiences.
            </p>

            <form
              onSubmit={handleNewsletter}
              className="mt-5 flex flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setNewsletterMessage("");
                }}
                placeholder="Enter your email address"
                disabled={newsletterLoading}
                className="min-w-0 flex-1 rounded-full border border-[#b99a6b] bg-[#fff8e9] px-5 py-3 text-sm text-[#302b21] outline-none placeholder:text-[#99866a] focus:border-[#a84627] disabled:opacity-60"
              />

              <button
                type="submit"
                disabled={newsletterLoading}
                className="rounded-full bg-[#a84627] px-7 py-3 text-sm font-bold text-[#fff1d6] transition hover:bg-[#78331e] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {newsletterLoading ? "Submitting..." : "Subscribe"}
              </button>
            </form>

            {newsletterMessage && (
              <p
                role="status"
                className="mt-3 text-sm font-bold text-[#52623e]"
              >
                {newsletterMessage}
              </p>
            )}
          </div>

          {/* CONTACT */}
          <div className="p-2 md:p-5" id="contact">
            <p className="text-xs font-black uppercase tracking-[0.25em] text-[#a84627]">
              LET'S CONNECT
            </p>

            <h2 className="mt-3 font-serif text-2xl font-black text-[#302b21]">
              Ready For Your Next Adventure?
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#665a47]">
              Have questions about a trip? Reach out to our team and we will help you get started.
            </p>

            <div className="mt-5 space-y-3 text-sm text-[#514633]">
              <p>📍 Chennai, Tamil Nadu, India</p>
              <p>🌐 www.strangerstosquad.com</p>

              <a
                href="mailto:adminstrangertosquad@gmail.com"
                className="flex items-center gap-2 break-all transition hover:text-[#a84627]"
              >
                ✉️ adminstrangertosquad@gmail.com
              </a>

              <a
                href="mailto:bookingstrangertosquad@gmail.com"
                className="flex items-center gap-2 break-all transition hover:text-[#a84627]"
              >
                📩 bookingstrangertosquad@gmail.com
              </a>
            </div>

            {/* SOCIAL MEDIA - CONTACT */}
            <div className="mt-6">
              <p className="mb-3 text-xs font-black uppercase tracking-[0.2em] text-[#a84627]">
                Follow Our Journey
              </p>

              <div className="flex flex-wrap gap-3">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#a84627] px-5 py-2.5 text-sm font-bold text-[#a84627] transition hover:bg-[#a84627] hover:text-white"
                >
                  Instagram ↗
                </a>

                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#26382c] px-5 py-2.5 text-sm font-bold text-[#26382c] transition hover:bg-[#26382c] hover:text-white"
                >
                  Facebook ↗
                </a>
              </div>
            </div>

            <a
              href="https://wa.me/918220412985?text=Hi%20Stranger%20To%20Squad%2C%20I%20would%20like%20to%20know%20about%20upcoming%20trips."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex rounded-full bg-[#26382c] px-7 py-3 text-sm font-bold text-[#f5dfb4] transition hover:bg-[#a84627]"
            >
              WhatsApp Us
            </a>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#b99a6b]/40 bg-[#281707] px-5 py-12 text-[#f5e7cc] md:px-10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-9 sm:grid-cols-3 lg:grid-cols-5">

          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <Link href="/" className="font-serif text-xl font-black">
              STRANGER <span className="text-[#e68b5e]">TO SQUAD</span>
            </Link>

            <p className="mt-3 text-[9px] font-bold tracking-[0.25em] text-[#d7bd8b]">
              MEET · EXPLORE · BELONG
            </p>

            <p className="mt-4 max-w-sm font-serif text-sm leading-7 text-[#d9cbb0]">
              Come as strangers, leave as a squad. Discover new places and create unforgettable memories.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-serif text-lg font-bold">Quick Links</h3>

            <div className="flex flex-col gap-3 text-sm text-[#d9cbb0]">
              <Link href="/" className="hover:text-[#e68b5e]">Home</Link>
              <Link href="/about" className="hover:text-[#e68b5e]">About</Link>
              <Link href="/trips" className="hover:text-[#e68b5e]">All Trips</Link>
              <a href="#destinations" className="hover:text-[#e68b5e]">Destinations</a>
              <a href="#activities" className="hover:text-[#e68b5e]">Activities</a>
              <a href="#contact" className="hover:text-[#e68b5e]">Contact</a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-serif text-lg font-bold">Activities</h3>

            <div className="flex flex-col items-start gap-3 text-sm text-[#d9cbb0]">
              {footerActivities.map(([name, slug]) => (
                <Link
                  key={slug}
                  href={`/activities/${slug}`}
                  className="transition hover:translate-x-1 hover:text-[#e68b5e]"
                >
                  {name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-serif text-lg font-bold">Trip Types</h3>

            <div className="flex flex-col items-start gap-3 text-sm text-[#d9cbb0]">
              {footerTripTypes.map(([name, slug]) => (
                <Link
                  key={slug}
                  href={`/trip-types/${slug}`}
                  className="transition hover:translate-x-1 hover:text-[#e68b5e]"
                >
                  {name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-serif text-lg font-bold">Follow Us</h3>

            <div className="flex flex-col gap-3 text-sm text-[#d9cbb0]">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#e68b5e]"
              >
                Instagram ↗
              </a>

              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#e68b5e]"
              >
                Facebook ↗
              </a>
            </div>
          </div>

        </div>

        <div className="mx-auto mt-8 max-w-7xl border-t border-[#d7bd8b]/30 pt-6 text-center">
          <p className="text-xs text-[#cbb995]">
            © 2024 Stranger To Squad. All rights reserved.
          </p>
        </div>
      </footer>

    </main>
  );
}
