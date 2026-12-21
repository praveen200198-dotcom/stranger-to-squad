
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const INSTAGRAM_URL = "https://www.instagram.com/strangers.2.squad/";
const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61597890053013";
const WHATSAPP_URL = "https://wa.me/918220412985";

const destinations = [
  { name: "Munnar", label: "Hill Station", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85" },
  { name: "Ooty", label: "Nature Escape", image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85" },
  { name: "Kodaikanal", label: "Mountain Views", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85" },
  { name: "Pondicherry", label: "Beach Escape", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=85" },
  { name: "Yercaud", label: "Forest Retreat", image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=85" },
  { name: "Coorg", label: "Green Getaway", image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=85" },
];

const activities = [
  {
    icon: "🥾",
    title: "Trekking",
    slug: "trekking",
    description: "Discover scenic trails and beautiful mountain views.",
    image: "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1000&q=85",
  },
  {
    icon: "🏕️",
    title: "Camping",
    slug: "camping",
    description: "Enjoy nights under the stars with your squad.",
    image: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=1000&q=85",
  },
  {
    icon: "📸",
    title: "Sightseeing",
    slug: "sightseeing",
    description: "Explore new places and capture special moments.",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1000&q=85",
  },
  {
    icon: "🎉",
    title: "Group Fun",
    slug: "group-fun",
    description: "Meet new people and make lasting friendships.",
    image: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1000&q=85",
  },
];

const tripTypes = [
  ["Nature Friendly", "nature-friendly"],
  ["Budget Travel", "budget-travel"],
  ["Cultural", "cultural"],
  ["Child-friendly", "child-friendly"],
  ["High Altitude", "high-altitude"],
  ["Dog-friendly", "dog-friendly"],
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
    details: "Discover beautiful destinations with a group of travel enthusiasts. Explore new places, experience local culture and create wonderful memories together.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "Easy Communication",
    description: "Stay connected with the trip team.",
    details: "Get important trip updates and travel information from our team. Stay connected before and during your journey.",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "Memorable Moments",
    description: "Create stories worth remembering.",
    details: "Capture photographs, share laughter and return home with stories worth telling.",
    image: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1200&q=85",
  },
];

function SectionTitle({ eyebrow, title, highlight, description, center = false, light = false }) {
  return (
    <div className={`${center ? "text-center" : ""} mb-8`}>
      <p className="mb-3 text-xs font-black uppercase tracking-[0.28em] text-[#f7931e]">
        — {eyebrow} —
      </p>
      <h2 className={`font-serif text-3xl font-bold leading-tight md:text-5xl ${light ? "text-white" : "text-[#0b1424]"}`}>
        {title} <span className="italic text-[#f7931e]">{highlight}</span>
      </h2>
      {description && (
        <p className={`mt-4 max-w-2xl text-sm leading-7 md:text-base ${center ? "mx-auto" : ""} ${light ? "text-slate-300" : "text-slate-600"}`}>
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
      <div className={`${className} flex items-center justify-center bg-slate-200 text-5xl`}>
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

function PrimaryButton({ href, children }) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center rounded-full bg-[#f7931e] px-7 py-3.5 text-sm font-bold text-[#0b1424] shadow-lg transition hover:-translate-y-1 hover:bg-[#ffad42]"
    >
      {children}
    </a>
  );
}

export default function HomePage() {
  const pathname = usePathname();

  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [email, setEmail] = useState("");
  const [newsletterMessage, setNewsletterMessage] = useState("");
  const [newsletterLoading, setNewsletterLoading] = useState(false);
  const [selectedBenefit, setSelectedBenefit] = useState(null);
  const [activeSection, setActiveSection] = useState("");

  // ACTIVE LINK FUNCTION
  const isActive = (href) => {
    if (href.startsWith("/#")) {
      return pathname === "/" && activeSection === href;
    }

    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(href + "/");
  };

  const activeClass = (href) =>
    isActive(href)
      ? "font-black text-[#f7931e] border-b-2 border-[#f7931e] pb-1"
      : "font-bold text-slate-200 transition hover:text-[#f7931e]";

  const footerClass = (href) =>
    isActive(href)
      ? "font-bold text-[#f7931e]"
      : "text-slate-300 transition hover:text-[#f7931e]";

  const sectionLink = (href) => {
    setActiveSection(href);
    setMobileMenu(false);
  };

  // LOAD UPCOMING TRIPS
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
          const tripList = Array.isArray(result.trips) ? result.trips : [];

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

  // NEWSLETTER
  async function handleNewsletter(event) {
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
        headers: { "Content-Type": "application/json" },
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
      setNewsletterMessage(
        error.message || "Unable to subscribe. Please try again."
      );
    } finally {
      setNewsletterLoading(false);
    }
  }

  const mainNavigation = [
    ["Home", "/"],
    ["About", "/about"],
    ["All Trips", "/trips"],
    ["Destinations", "/#destinations"],
    ["Activities", "/#activities"],
    ["Contact", "/#contact"],
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#0b1424]">

      {/* ANNOUNCEMENT BAR */}
      <div className="bg-[#f7931e] px-4 py-2 text-center text-[10px] font-black tracking-[0.25em] text-[#0b1424]">
        STRANGER TO SQUAD · MEET · EXPLORE · BELONG
      </div>

      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-slate-700 bg-[#0b1424] shadow-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">

          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#f7931e] bg-[#f7931e] font-serif text-xl font-bold text-[#0b1424]">
              
<img src="/logo.png" alt="Stranger To Squad Logo" className="h-12 w-12 object-contain" />

            </div>
            <div>
              <h1 className="font-serif text-lg font-black tracking-wide text-white md:text-xl">
                STRANGER <span className="text-[#f7931e]">TO SQUAD</span>
              </h1>
              <p className="text-[9px] font-bold tracking-[0.25em] text-slate-400">
                MEET · EXPLORE · BELONG
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 lg:flex">
            {mainNavigation.map(([label, href]) => (
              <Link
                key={label}
                href={href}
                onClick={() => sectionLink(href)}
                className={`text-xs transition ${activeClass(href)}`}
                aria-current={isActive(href) ? "page" : undefined}
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <PrimaryButton href="/trips">Explore Trips ↗</PrimaryButton>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenu(!mobileMenu)}
            className="rounded-lg border border-[#f7931e] px-3 py-2 text-xl text-[#f7931e] lg:hidden"
            aria-label="Toggle navigation"
          >
            ☰
          </button>
        </div>

        {mobileMenu && (
          <div className="border-t border-slate-700 bg-[#14243b] px-5 py-5 lg:hidden">
            <nav className="flex flex-col gap-5">
              {mainNavigation.map(([label, href]) => (
                <Link
                  key={label}
                  href={href}
                  onClick={() => sectionLink(href)}
                  className={`text-sm ${activeClass(href)}`}
                  aria-current={isActive(href) ? "page" : undefined}
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* HERO */}
      <section
        id="home"
        className="relative flex min-h-[560px] items-center bg-cover bg-center px-5 py-20 md:min-h-[680px] md:px-10"
        style={{
          backgroundImage:
            "linear-gradient(90deg,rgba(11,20,36,.92),rgba(11,20,36,.65),rgba(11,20,36,.18)),url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2000&q=90')",
        }}
      >
        <div className="mx-auto w-full max-w-7xl">
          <div className="max-w-3xl">
            <p className="mb-6 text-xs font-black uppercase tracking-[0.3em] text-[#f7931e]">
              YOUR NEXT ADVENTURE STARTS HERE
            </p>

            <h2 className="font-serif text-5xl font-black leading-[1.08] text-white md:text-7xl">
              Come as Strangers,
              <br />
              Leave as <span className="italic text-[#f7931e]">a Squad.</span>
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-200 md:text-lg">
              Meet new people, explore amazing places and create unforgettable
              memories together. Your next adventure starts with us.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <PrimaryButton href="/trips">
                Explore Upcoming Trips ↗
              </PrimaryButton>

              <Link
                href="/about"
                className="inline-flex items-center rounded-full border border-white px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white hover:text-[#0b1424]"
              >
                Discover Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="border-b border-slate-200 bg-[#f1f5f9] px-5 py-8">
        <div className="mx-auto grid max-w-7xl gap-6 text-center sm:grid-cols-3">
          {["Meet New People", "Explore New Places", "Create Memories"].map(
            (label, index) => (
              <div
                key={label}
                className="flex items-center justify-center gap-3 font-serif text-lg font-bold text-[#0b1424]"
              >
                <span className="text-3xl text-[#f7931e]">
                  {["♧", "⌁", "◎"][index]}
                </span>
                {label}
              </div>
            )
          )}
        </div>
      </section>

      {/* STATISTICS */}
      <section className="border-b border-slate-200 bg-white px-5 py-14 md:px-10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-10 text-center md:grid-cols-4">
          {[
            ["500+", "Trips Organized", "Trips organized by our team"],
            ["5000+", "Happy Travellers", "Travellers who journeyed with us"],
            ["500+", "Destinations", "Places explored by our community"],
            ["24/7", "Travel Support", "Assistance whenever you need us"],
          ].map(([number, title, description]) => (
            <div key={title}>
              <p className="font-serif text-4xl font-black text-[#f7931e] md:text-5xl">
                {number}
              </p>
              <h3 className="mt-3 font-serif text-base font-bold text-[#0b1424] md:text-lg">
                {title}
              </h3>
              <p className="mt-1 text-xs text-slate-500">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="bg-[#f1f5f9] px-5 py-16 md:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">
          <div className="rotate-[-2deg] rounded-xl border-[10px] border-white bg-white p-2 shadow-xl">
            <ImageFallback
              src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=85"
              alt="Friends travelling together"
              className="h-[280px] w-full object-cover md:h-[390px]"
            />
            <p className="mt-3 text-center font-serif text-sm italic text-slate-500">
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

            <p className="text-sm leading-8 text-slate-600 md:text-base">
              Stranger To Squad is a travel community built for people who love
              exploring. Whether you come alone or with friends, you get an
              opportunity to meet like-minded travellers and experience
              something new.
            </p>

            <Link
              href="/about"
              className="mt-7 inline-flex rounded-full bg-[#f7931e] px-7 py-3.5 text-sm font-bold text-[#0b1424] hover:bg-[#ffad42]"
            >
              Discover Our Story →
            </Link>
          </div>
        </div>
      </section>

      {/* UPCOMING TRIPS */}
      <section
        id="trips"
        className="scroll-mt-24 bg-[#0b1424] px-5 py-16 md:px-10"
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
              className="mb-7 inline-flex w-fit rounded-full border border-[#f7931e] px-6 py-3 text-sm font-bold text-[#f7931e] hover:bg-[#f7931e] hover:text-[#0b1424]"
            >
              View All Trips →
            </Link>
          </div>

          {loading ? (
            <div className="py-12 text-center text-slate-300">
              Loading upcoming trips...
            </div>
          ) : upcomingTrips.length === 0 ? (
            <div className="rounded-2xl border border-slate-700 bg-[#14243b] px-6 py-12 text-center">
              <p className="font-serif text-xl font-bold text-white">
                New adventures are coming soon!
              </p>
              <p className="mt-2 text-sm text-slate-300">
                Stay connected with us for upcoming trips.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {upcomingTrips.map((trip, index) => (
                <article
                  key={trip.id || trip.tripId || trip.tripName || index}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg transition hover:-translate-y-2"
                >
                  <div className="relative h-52 overflow-hidden">
                    <ImageFallback
                      src={trip.image || trip.imageUrl || trip.tripImage || ""}
                      alt={trip.tripName || "Travel destination"}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-[#f7931e] px-4 py-2 text-xs font-black text-[#0b1424]">
                      Upcoming Trip
                    </span>
                  </div>

                  <div className="p-5 text-[#0b1424]">
                    <h3 className="font-serif text-xl font-black">
                      {trip.tripName || trip.name || "Adventure Trip"}
                    </h3>
                    <div className="mt-3 space-y-2 text-sm text-slate-600">
                      <p>📍 {trip.destination || "Destination"}</p>
                      <p>📅 {trip.travelDate || trip.date || "Date to be announced"}</p>
                      <p>₹ {trip.price || trip.tripPrice || "Contact us"}</p>
                    </div>
                   <Link
  href={`/trips/${trip.slug || trip.tripId || (trip.tripName || trip.name || trip.destination || "trip").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`}
  className="mt-5 inline-flex w-full justify-center rounded-full bg-[#f28c28] px-5 py-3 text-sm font-bold text-[#0b1424] hover:bg-[#ffad42]"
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

      {/* DESTINATIONS */}
      <section id="destinations" className="bg-white px-5 py-16 md:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="GET INSPIRED"
            title="Popular"
            highlight="Destinations"
            description="From peaceful hills to beautiful beaches, find a place that inspires you."
            center
          />

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {destinations.map((place) => (
              <Link
                key={place.name}
                href={`/destinations/${place.name.toLowerCase()}`}
                aria-label={`Explore ${place.name} popular places and details`}
                className="group relative block h-[210px] overflow-hidden rounded-xl border-4 border-slate-100 shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-[#f7931e]"
              >
                <ImageFallback
                  src={place.image}
                  alt={place.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b1424]/90 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-3 right-3">
                  <h3 className="font-serif text-lg font-black text-white">
                    {place.name}
                  </h3>
                  <p className="text-[11px] text-[#fbbf24]">{place.label}</p>
                  <p className="mt-2 text-xs font-bold text-white">Explore Places →</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCES */}
      <section id="activities" className="bg-[#0b1424] px-5 py-16 md:px-10">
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
              <Link
                key={activity.slug}
                href={`/experiences/${activity.slug}`}
                className="group block overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-[#f7931e]"
              >
                <div className="relative h-48 overflow-hidden">
                  <ImageFallback
                    src={activity.image}
                    alt={activity.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                </div>

                <div className="p-5 text-center text-[#0b1424]">
                  <span className="text-3xl">{activity.icon}</span>
                  <h3 className="mt-2 font-serif text-xl font-black">
                    {activity.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {activity.description}
                  </p>
                  <span className="mt-4 inline-flex rounded-full bg-[#f7931e] px-5 py-2.5 text-xs font-bold text-[#0b1424] transition group-hover:bg-[#ffad42]">
                    Explore Details →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHY TRAVEL WITH US */}
      <section className="bg-[#f1f5f9] px-5 py-16 md:px-10">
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
                className="group overflow-hidden rounded-xl border border-slate-200 bg-white text-left shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <span className="absolute bottom-3 right-3 rounded-full bg-[#f7931e] px-3 py-1.5 text-xs font-bold text-[#0b1424]">
                    View Details →
                  </span>
                </div>

                <div className="px-4 py-5 text-center">
                  <h3 className="font-serif text-lg font-black text-[#0b1424]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {item.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFIT POPUP */}
      {selectedBenefit && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4"
          onClick={() => setSelectedBenefit(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border-4 border-white bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedBenefit(null)}
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#0b1424] text-2xl text-white"
              aria-label="Close details"
            >
              ×
            </button>
            <img
              src={selectedBenefit.image}
              alt={selectedBenefit.title}
              className="h-56 w-full object-cover sm:h-72"
            />
            <div className="p-6 sm:p-8">
              <p className="text-[10px] font-black uppercase tracking-[0.28em] text-[#f7931e]">
                THE SQUAD DIFFERENCE
              </p>
              <h2 className="mt-2 font-serif text-2xl font-black text-[#0b1424]">
                {selectedBenefit.title}
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                {selectedBenefit.details}
              </p>
              <button
                type="button"
                onClick={() => setSelectedBenefit(null)}
                className="mt-6 rounded-full bg-[#f7931e] px-7 py-3 text-sm font-bold text-[#0b1424]"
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
            "linear-gradient(90deg,rgba(11,20,36,.90),rgba(11,20,36,.65)),url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-xs font-black uppercase tracking-[0.3em] text-[#f7931e]">
            YOUR PEOPLE ARE WAITING
          </p>
          <h2 className="mx-auto mt-4 max-w-4xl font-serif text-3xl font-black text-white md:text-5xl">
            Your next favourite destination and your next favourite people are waiting.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-200 md:text-base">
            Don't wait for the perfect time. Find your next adventure and become part of the squad.
          </p>
          <div className="mt-8">
            <PrimaryButton href="/trips">Find Your Next Trip →</PrimaryButton>
          </div>
        </div>
      </section>

      {/* NEWSLETTER AND CONTACT */}
      <section className="bg-[#f1f5f9] px-5 py-14 md:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2">

          <div className="rounded-xl border border-slate-200 bg-white p-7 shadow-sm">
            <p className="text-xs font-black uppercase tracking-[0.25em] text-[#f7931e]">
              STAY IN THE LOOP
            </p>
            <h2 className="mt-3 font-serif text-2xl font-black text-[#0b1424]">
              Get updates on upcoming adventures.
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">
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
                className="min-w-0 flex-1 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm text-[#0b1424] outline-none focus:border-[#f7931e]"
              />
              <button
                type="submit"
                disabled={newsletterLoading}
                className="rounded-full bg-[#f7931e] px-7 py-3 text-sm font-bold text-[#0b1424] disabled:opacity-60"
              >
                {newsletterLoading ? "Submitting..." : "Subscribe"}
              </button>
            </form>

            {newsletterMessage && (
              <p role="status" className="mt-3 text-sm font-bold text-[#0b1424]">
                {newsletterMessage}
              </p>
            )}
          </div>

          <div className="p-2 md:p-5" id="contact">
            <p className="text-xs font-black uppercase tracking-[0.25em] text-[#f7931e]">
              LET'S CONNECT
            </p>
            <h2 className="mt-3 font-serif text-2xl font-black text-[#0b1424]">
              Ready For Your Next Adventure?
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Have questions about a trip? Reach out to our team and we will help you get started.
            </p>

            <div className="mt-5 space-y-3 text-sm text-slate-700">
              <p>📍 Chennai, Tamil Nadu, India</p>
              <p>🌐 www.strangerstosquad.com</p>
              <a href="mailto:adminstrangertosquad@gmail.com" className="block break-all hover:text-[#f7931e]">
                ✉️ adminstrangertosquad@gmail.com
              </a>
              <a href="mailto:bookingstrangertosquad@gmail.com" className="block break-all hover:text-[#f7931e]">
                📩 bookingstrangertosquad@gmail.com
              </a>
            </div>

            <div className="mt-6">
              <p className="mb-3 text-xs font-black uppercase tracking-[0.2em] text-[#f7931e]">
                Follow Our Journey
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-[#f7931e] px-5 py-2.5 text-sm font-bold text-[#df7810] hover:bg-[#f7931e] hover:text-[#0b1424]"
                >
                  Instagram ↗
                </a>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-[#0b1424] px-5 py-2.5 text-sm font-bold text-[#0b1424] hover:bg-[#0b1424] hover:text-white"
                >
                  Facebook ↗
                </a>
              </div>
            </div>

            <a
              href={`${WHATSAPP_URL}?text=Hi%20Stranger%20To%20Squad%2C%20I%20would%20like%20to%20know%20about%20upcoming%20trips.`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex rounded-full bg-[#0b1424] px-7 py-3 text-sm font-bold text-white hover:bg-[#f7931e] hover:text-[#0b1424]"
            >
              WhatsApp Us ↗
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-700 bg-[#0b1424] px-5 py-12 text-white md:px-10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-9 sm:grid-cols-3 lg:grid-cols-5">

          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <Link href="/" className="font-serif text-xl font-black">
              STRANGER <span className="text-[#f7931e]">TO SQUAD</span>
            </Link>
            <p className="mt-3 text-[9px] font-bold tracking-[0.25em] text-slate-400">
              MEET · EXPLORE · BELONG
            </p>
            <p className="mt-4 max-w-sm text-sm leading-7 text-slate-300">
              Come as strangers, leave as a squad. Discover new places and create unforgettable memories.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-bold">Quick Links</h3>
            <div className="flex flex-col gap-3 text-sm">
              <Link href="/" className={footerClass("/")}>Home</Link>
              <Link href="/about" className={footerClass("/about")}>About</Link>
              <Link href="/trips" className={footerClass("/trips")}>All Trips</Link>

              <Link href="/#destinations" onClick={() => sectionLink("/#destinations")} className={footerClass("/#destinations")}>
                Destinations
              </Link>
              <Link href="/#activities" onClick={() => sectionLink("/#activities")} className={footerClass("/#activities")}>
                Activities
              </Link>
              <Link href="/#contact" onClick={() => sectionLink("/#contact")} className={footerClass("/#contact")}>
                Contact
              </Link>
            </div>
          </div>

          {/* EXPERIENCES */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-bold">Experiences</h3>
            <div className="flex flex-col gap-3 text-sm">
              {activities.map((item) => (
                <Link
                  key={item.slug}
                  href={`/experiences/${item.slug}`}
                  className={
                    pathname === `/experiences/${item.slug}`
                      ? "font-bold text-[#f7931e]"
                      : "text-slate-300 transition hover:text-[#f7931e]"
                  }
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </div>

          {/* TRIP TYPES */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-bold">Trip Types</h3>
            <div className="flex flex-col gap-3 text-sm">
              {tripTypes.map(([name, slug]) => (
                <Link
                  key={slug}
                  href={`/trip-types/${slug}`}
                  className={
                    pathname === `/trip-types/${slug}`
                      ? "font-bold text-[#f7931e]"
                      : "text-slate-300 transition hover:text-[#f7931e]"
                  }
                >
                  {name}
                </Link>
              ))}
            </div>
          </div>

          {/* SOCIAL LINKS */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-bold">Follow Us</h3>
            <div className="flex flex-col gap-3 text-sm text-slate-300">
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#f7931e]">
                Instagram ↗
              </a>
              <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#f7931e]">
                Facebook ↗
              </a>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-7xl border-t border-slate-700 pt-6 text-center">
          <p className="text-xs text-slate-400">
            © 2024 Stranger To Squad. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
