
"use client";

import Link from "next/link";

const journeyHighlights = [
  {
    icon: "🧭",
    title: "Explore New Places",
    text: "Discover destinations and experiences beyond your everyday routine.",
  },
  {
    icon: "🤝",
    title: "Meet New People",
    text: "Connect with travellers and build friendships along the journey.",
  },
  {
    icon: "✨",
    title: "Create Memories",
    text: "Make every journey a collection of unforgettable moments.",
  },
  {
    icon: "🌍",
    title: "Travel Together",
    text: "Enjoy shared adventures with people who love exploring.",
  },
];

const values = [
  {
    icon: "🎯",
    title: "Our Mission",
    text: "To bring people together through meaningful travel experiences, new friendships and memorable group adventures.",
  },
  {
    icon: "🌍",
    title: "Our Vision",
    text: "To build a welcoming travel community where everyone gets an opportunity to explore, connect and belong.",
  },
  {
    icon: "❤️",
    title: "Our Values",
    text: "We believe in friendship, responsible travel, respect, transparency and creating positive experiences for everyone.",
  },
];

const benefits = [
  {
    icon: "📍",
    title: "Handpicked Destinations",
    text: "Explore interesting destinations selected for memorable travel experiences.",
  },
  {
    icon: "💰",
    title: "Budget-Conscious Travel",
    text: "Discover travel options planned with value and affordability in mind.",
  },
  {
    icon: "💬",
    title: "Easy Communication",
    text: "Get in touch with our team for trip information and assistance.",
  },
  {
    icon: "🧭",
    title: "Expert Planning",
    text: "Get help with trip details, itineraries and travel arrangements.",
  },
  {
    icon: "🧳",
    title: "Flexible Experiences",
    text: "Explore stranger trips, friends trips and family travel experiences.",
  },
  {
    icon: "🤝",
    title: "A Travel Community",
    text: "Meet people with similar interests and enjoy experiences together.",
  },
];

const tripCategories = [
  {
    title: "Stranger Trips",
    subtitle: "Come Alone. Leave With Friends.",
    image:
      "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1000&q=85",
    text: "Meet new people, share experiences and build friendships while exploring new destinations.",
  },
  {
    title: "Friends Trips",
    subtitle: "Your Friends. Your Adventure.",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85",
    text: "Plan exciting getaways and discover beautiful places with your favourite people.",
  },
  {
    title: "Family Trips",
    subtitle: "Memories Across Generations.",
    image:
      "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1000&q=85",
    text: "Enjoy quality time and memorable travel experiences with your family.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f4e8d0] text-[#29271f]">

      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-[#b99a6b]/50 bg-[#f5e9d3]/95 shadow-sm backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">

          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#a84627] font-serif text-xl font-black text-white">
              SS
            </div>
            <div>
              <h2 className="font-serif text-lg font-black tracking-wide md:text-xl">
                STRANGER <span className="text-[#a84627]">TO SQUAD</span>
              </h2>
              <p className="text-[9px] font-bold tracking-[0.25em] text-[#75654e]">
                MEET · EXPLORE · BELONG
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-bold text-[#423b30] md:flex">
            <Link href="/" className="hover:text-[#a84627]">Home</Link>
            <Link href="/about" className="text-[#a84627]">About</Link>
            <Link href="/trips" className="hover:text-[#a84627]">All Trips</Link>
            <Link href="/#destinations" className="hover:text-[#a84627]">Destinations</Link>
            <Link href="/#activities" className="hover:text-[#a84627]">Activities</Link>
            <Link href="/#contact" className="hover:text-[#a84627]">Contact</Link>
          </nav>

          <Link
            href="/trips"
            className="rounded-full bg-[#a84627] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#78331e] md:px-6 md:text-sm"
          >
            Explore Trips →
          </Link>
        </div>
      </header>

      {/* HERO BANNER */}
      <section
        className="relative flex min-h-[470px] items-center justify-center bg-cover bg-center px-5 py-20 text-center md:min-h-[540px]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(24,34,27,.58),rgba(24,34,27,.68)),url('https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=2000&q=90')",
        }}
      >
        <div className="mx-auto max-w-5xl">
          <p className="text-xs font-black uppercase tracking-[0.3em] text-[#f3cf8b]">
            OUR JOURNEY · OUR PEOPLE · OUR STORY
          </p>

          <h1 className="mt-6 font-serif text-5xl font-black leading-tight text-[#fff1d6] md:text-7xl">
            Explore Your World.
            <br />
            <span className="italic text-[#e68b5e]">
              Find Your Squad.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl font-serif text-base leading-8 text-[#f5e7cc] md:text-lg">
            Come as strangers, leave as a squad. We bring people together
            through travel, shared experiences and unforgettable memories.
          </p>

          <Link
            href="/trips"
            className="mt-9 inline-flex rounded-full bg-[#a84627] px-8 py-4 text-sm font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#78331e]"
          >
            Discover Your Next Journey →
          </Link>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

          <div className="relative">
            <div className="rotate-[-2deg] border-[10px] border-[#fff5e2] bg-[#fff5e2] p-2 shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=85"
                alt="Friends enjoying a group travel experience"
                className="h-[320px] w-full object-cover md:h-[430px]"
              />
              <p className="py-3 text-center font-serif text-sm italic text-[#665a47]">
                Adventures are better together.
              </p>
            </div>

            <div className="absolute -bottom-5 -right-2 hidden rounded-xl bg-[#293a2e] p-5 text-center text-[#fff1d6] shadow-lg sm:block">
              <p className="font-serif text-2xl font-black">SS</p>
              <p className="mt-1 text-[9px] font-bold tracking-[0.2em]">
                MEET · EXPLORE
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs font-black uppercase tracking-[0.25em] text-[#a84627]">
              — A WORLD OF INSPIRATION —
            </p>

            <h2 className="mt-4 font-serif text-4xl font-black leading-tight md:text-5xl">
              More Than
              <br />
              <span className="italic text-[#a84627]">
                Just A Trip.
              </span>
            </h2>

            <p className="mt-7 text-sm leading-8 text-[#665a47] md:text-base">
              Stranger To Squad is a travel community created for people
              who love exploring new places, meeting new people and
              experiencing something different.
            </p>

            <p className="mt-5 text-sm leading-8 text-[#665a47] md:text-base">
              We believe travelling is not just about reaching a destination.
              It is about the people we meet, the stories we share and the
              memories we create along the way.
            </p>

            <p className="mt-5 text-sm leading-8 text-[#665a47] md:text-base">
              Whether you travel solo, with friends or with family, we want
              every journey to give you an opportunity to connect, discover
              and belong.
            </p>

            <p className="mt-6 font-serif text-xl font-bold italic text-[#a84627]">
              Come as strangers. Leave as a squad.
            </p>

            <Link
              href="/trips"
              className="mt-7 inline-flex rounded-full bg-[#a84627] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#78331e]"
            >
              Find Your Journey →
            </Link>
          </div>
        </div>
      </section>

      {/* JOURNEY HIGHLIGHTS */}
      <section className="border-y border-[#c9ad7c] bg-[#e9d8b8] px-5 py-16 md:px-10">
        <div className="mx-auto max-w-7xl">

          <div className="mb-10 text-center">
            <p className="text-xs font-black uppercase tracking-[0.25em] text-[#a84627]">
              WHAT MAKES TRAVEL SPECIAL
            </p>
            <h2 className="mt-3 font-serif text-3xl font-black md:text-4xl">
              Every Journey Has A <span className="italic text-[#a84627]">Story</span>
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {journeyHighlights.map((item) => (
              <article
                key={item.title}
                className="rounded-xl border border-[#cbb58d] bg-[#f8efdf] p-7 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="text-4xl">{item.icon}</span>
                <h3 className="mt-4 font-serif text-xl font-black">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#665a47]">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* MISSION / VISION / VALUES */}
      <section className="bg-[#293a2e] px-5 py-20 text-[#fff1d6] md:px-10">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">
            <p className="text-xs font-black uppercase tracking-[0.3em] text-[#e6c68e]">
              WHAT WE BELIEVE
            </p>
            <h2 className="mt-4 font-serif text-4xl font-black md:text-5xl">
              Our Purpose & <span className="italic text-[#e68b5e]">Values</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#e5d7bd]">
              The ideas and values that guide every experience we create.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {values.map((item) => (
              <article
                key={item.title}
                className="rounded-xl border border-[#d7bd8b]/30 bg-[#1e3025] p-8 text-center transition hover:-translate-y-1 hover:border-[#e68b5e]"
              >
                <span className="text-5xl">{item.icon}</span>
                <h3 className="mt-5 font-serif text-2xl font-black text-[#f5dfb4]">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-8 text-[#e5d7bd]">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY TRAVEL WITH US */}
      <section className="bg-[#f4e8d0] px-5 py-20 md:px-10">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">
            <p className="text-xs font-black uppercase tracking-[0.25em] text-[#a84627]">
              THE SQUAD DIFFERENCE
            </p>
            <h2 className="mt-3 font-serif text-4xl font-black md:text-5xl">
              Why Travel <span className="italic text-[#a84627]">With Us?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#665a47]">
              More than destinations, we focus on the experience of travelling together.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((item) => (
              <article
                key={item.title}
                className="rounded-xl border border-[#cbb58d] bg-[#f9efdd] p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <span className="text-4xl">{item.icon}</span>
                <h3 className="mt-4 font-serif text-xl font-black">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#665a47]">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TRAVEL YOUR WAY */}
      <section className="bg-[#e9d8b8] px-5 py-20 md:px-10">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">
            <p className="text-xs font-black uppercase tracking-[0.25em] text-[#a84627]">
              FIND YOUR KIND OF ADVENTURE
            </p>
            <h2 className="mt-3 font-serif text-4xl font-black md:text-5xl">
              Travel Your <span className="italic text-[#a84627]">Way.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#665a47]">
              Whether you are travelling alone or with your loved ones,
              there is a journey waiting for you.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {tripCategories.map((trip) => (
              <article
                key={trip.title}
                className="group overflow-hidden rounded-xl border-4 border-[#fff5e2] bg-[#fff5e2] shadow-md transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="overflow-hidden">
                  <img
                    src={trip.image}
                    alt={trip.title}
                    className="h-60 w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                </div>

                <div className="p-6">
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#a84627]">
                    {trip.subtitle}
                  </p>

                  <h3 className="mt-3 font-serif text-2xl font-black">
                    {trip.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#665a47]">
                    {trip.text}
                  </p>

                  <Link
                    href="/trips"
                    className="mt-5 inline-flex font-bold text-[#a84627] transition hover:text-[#78331e]"
                  >
                    Explore Trips →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HAPPY TRAVELLERS */}
      <section className="bg-[#f4e8d0] px-5 py-20 md:px-10">
        <div className="mx-auto max-w-6xl">

          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.25em] text-[#a84627]">
                THE PEOPLE BEHIND THE JOURNEY
              </p>

              <h2 className="mt-4 font-serif text-4xl font-black leading-tight md:text-5xl">
                Every Traveller
                <br />
                Has A <span className="italic text-[#a84627]">Story.</span>
              </h2>

              <p className="mt-6 text-sm leading-8 text-[#665a47] md:text-base">
                The best part of travelling is the people we meet and the
                moments we share. Our goal is to create opportunities for
                travellers to connect, explore and build memories together.
              </p>

              <p className="mt-4 text-sm leading-8 text-[#665a47]">
                As our travel community grows, this space will showcase
                genuine traveller stories, trip photographs and experiences
                shared by our guests.
              </p>

              <Link
                href="/trips"
                className="mt-7 inline-flex rounded-full bg-[#a84627] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#78331e]"
              >
                Be Part Of The Squad →
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=800&q=85"
                alt="Beautiful nature destination"
                className="h-56 w-full rounded-xl object-cover shadow-md"
              />
              <img
                src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=85"
                alt="Friends enjoying time together"
                className="mt-8 h-56 w-full rounded-xl object-cover shadow-md"
              />
              <img
                src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=85"
                alt="Mountain adventure destination"
                className="-mt-4 h-56 w-full rounded-xl object-cover shadow-md"
              />
              <img
                src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=85"
                alt="Travel landscape"
                className="h-56 w-full rounded-xl object-cover shadow-md"
              />
            </div>
          </div>
        </div>
      </section>

      {/* PLAN YOUR TRIP CTA */}
      <section
        className="bg-cover bg-center px-5 py-20 text-center md:px-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(24,34,27,.82),rgba(24,34,27,.82)),url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="mx-auto max-w-4xl">
          <p className="text-xs font-black uppercase tracking-[0.3em] text-[#f3cf8b]">
            YOUR NEXT ADVENTURE AWAITS
          </p>

          <h2 className="mt-5 font-serif text-4xl font-black text-[#fff1d6] md:text-6xl">
            Ready to Find
            <br />
            <span className="italic text-[#e68b5e]">Your Squad?</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#f5e7cc] md:text-base">
            Discover new destinations, meet new people and create
            unforgettable memories with Stranger To Squad.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/trips"
              className="rounded-full bg-[#a84627] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#78331e]"
            >
              Explore Upcoming Trips →
            </Link>

            <a
              href="https://wa.me/918220412985?text=Hi%20Stranger%20To%20Squad%2C%20I%20would%20like%20to%20know%20more%20about%20your%20travel%20experiences."
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[#f5dfb4] px-8 py-4 text-sm font-bold text-[#fff1d6] transition hover:bg-[#f5dfb4] hover:text-[#293a2e]"
            >
              Chat With Us
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#281707] px-5 py-12 text-[#f5e7cc] md:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-4">

          <div>
            <Link href="/" className="font-serif text-xl font-black">
              STRANGER <span className="text-[#e68b5e]">TO SQUAD</span>
            </Link>

            <p className="mt-3 text-[9px] font-bold tracking-[0.25em] text-[#d7bd8b]">
              MEET · EXPLORE · BELONG
            </p>

            <p className="mt-5 max-w-xs font-serif text-sm leading-7 text-[#d9cbb0]">
              Come as strangers, leave as a squad. Discover new places and create unforgettable memories.
            </p>
          </div>

          <div>
            <h3 className="mb-5 font-serif text-lg font-bold">Quick Links</h3>
            <div className="flex flex-col gap-3 text-sm text-[#d9cbb0]">
              <Link href="/" className="hover:text-[#e68b5e]">Home</Link>
              <Link href="/about" className="hover:text-[#e68b5e]">About Us</Link>
              <Link href="/trips" className="hover:text-[#e68b5e]">All Trips</Link>
              <Link href="/#destinations" className="hover:text-[#e68b5e]">Destinations</Link>
              <Link href="/#activities" className="hover:text-[#e68b5e]">Activities</Link>
              <Link href="/#contact" className="hover:text-[#e68b5e]">Contact</Link>
            </div>
          </div>

          <div>
            <h3 className="mb-5 font-serif text-lg font-bold">Explore</h3>
            <div className="flex flex-col gap-3 text-sm text-[#d9cbb0]">
              <Link href="/activities/trekking" className="hover:text-[#e68b5e]">Trekking</Link>
              <Link href="/activities/city-tour" className="hover:text-[#e68b5e]">City Tour</Link>
              <Link href="/activities/jungle-safari" className="hover:text-[#e68b5e]">Jungle Safari</Link>
              <Link href="/trip-types/nature-friendly" className="hover:text-[#e68b5e]">Nature Friendly</Link>
              <Link href="/trip-types/budget-travel" className="hover:text-[#e68b5e]">Budget Travel</Link>
            </div>
          </div>

          <div>
            <h3 className="mb-5 font-serif text-lg font-bold">Follow Us</h3>
            <div className="flex flex-col gap-3 text-sm text-[#d9cbb0]">
              <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className="hover:text-[#e68b5e]">Instagram</a>
              <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" className="hover:text-[#e68b5e]">Facebook</a>
              <a
                href="https://wa.me/918220412985"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#e68b5e]"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-7xl border-t border-[#d7bd8b]/30 pt-6 text-center">
          <p className="text-xs text-[#cbb995]">
            © {new Date().getFullYear()} Stranger To Squad. All rights reserved.
          </p>
        </div>
      </footer>

    </main>
  );
}

