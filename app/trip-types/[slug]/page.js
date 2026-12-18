
"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

const tripTypes = {
  "nature-friendly": {
    title: "Nature Friendly Trips",
    subtitle: "Reconnect With Nature",
    description:
      "Escape from busy city life and discover peaceful destinations surrounded by mountains, forests, waterfalls and beautiful landscapes. Enjoy fresh air and unforgettable outdoor experiences.",
    image:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=900&q=85",
    ],
    highlights: [
      "Mountain and forest exploration",
      "Waterfall visits",
      "Scenic viewpoints",
      "Nature photography",
      "Peaceful outdoor experiences",
    ],
  },

  "budget-travel": {
    title: "Budget Travel",
    subtitle: "Explore More, Spend Less",
    description:
      "Discover amazing destinations without spending too much. Our budget travel experiences focus on affordable stays, group travel and memorable adventures.",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=900&q=85",
    ],
    highlights: [
      "Affordable group packages",
      "Budget-friendly accommodation",
      "Shared travel experiences",
      "Cost-conscious itineraries",
      "New friends and memories",
    ],
  },

  cultural: {
    title: "Cultural Trips",
    subtitle: "Discover Culture and Heritage",
    description:
      "Explore the traditions, history, architecture, local food and lifestyles of different destinations. Experience the stories and culture behind every place.",
    image:
      "https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=1800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=900&q=85",
    ],
    highlights: [
      "Historical places",
      "Local traditions",
      "Traditional food experiences",
      "Heritage sightseeing",
      "Cultural activities",
    ],
  },

  "child-friendly": {
    title: "Child-friendly Trips",
    subtitle: "Family Adventures for Everyone",
    description:
      "Enjoy memorable family holidays with experiences suitable for children and adults. Discover relaxed destinations and family-friendly activities.",
    image:
      "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=900&q=85",
    ],
    highlights: [
      "Family-friendly destinations",
      "Relaxed travel schedules",
      "Fun outdoor activities",
      "Suitable accommodation options",
      "Memories for the whole family",
    ],
  },

  "high-altitude": {
    title: "High Altitude Trips",
    subtitle: "Adventure Above the Clouds",
    description:
      "Explore breathtaking mountain destinations, high-altitude landscapes and spectacular viewpoints. Enjoy mountain adventures with proper planning and preparation.",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1464278533981-50106e6176b1?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1464278533981-50106e6176b1?auto=format&fit=crop&w=900&q=85",
    ],
    highlights: [
      "Mountain exploration",
      "High-altitude viewpoints",
      "Scenic mountain drives",
      "Adventure experiences",
      "Weather and altitude awareness",
    ],
  },

  "dog-friendly": {
    title: "Dog-friendly Trips",
    subtitle: "Bring Your Best Friend Along",
    description:
      "Enjoy travel experiences with your four-legged companions. Discover pet-friendly stays and destinations where you and your dog can enjoy the journey together.",
    image:
      "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?auto=format&fit=crop&w=900&q=85",
    ],
    highlights: [
      "Pet-friendly destinations",
      "Outdoor walks with dogs",
      "Pet-friendly accommodation options",
      "Travel tips for pet owners",
      "Experiences with your furry friend",
    ],
  },
};

export default function TripTypeDetailsPage() {
  const params = useParams();
  const slug = params.slug;
  const trip = tripTypes[slug];

  if (!trip) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#f4e8d0] px-5 text-center">
        <h1 className="font-serif text-4xl font-bold text-[#302b21]">
          Trip Type Not Found
        </h1>
        <Link
          href="/"
          className="mt-6 rounded-full bg-[#a84627] px-7 py-3 font-bold text-white"
        >
          Back to Home
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f4e8d0] text-[#29271f]">

      <div className="bg-[#26382c] px-4 py-3 text-center text-xs font-bold tracking-[0.25em] text-[#f5dfb4]">
        STRANGER TO SQUAD · MEET · EXPLORE · BELONG
      </div>

      <header className="border-b border-[#b99a6b] bg-[#f5e9d3] px-5 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link href="/" className="font-serif text-xl font-black">
            STRANGER <span className="text-[#a84627]">TO SQUAD</span>
          </Link>

          <Link
            href="/"
            className="rounded-full border border-[#a84627] px-5 py-2 text-sm font-bold text-[#78331e]"
          >
            Back to Home
          </Link>
        </div>
      </header>

      {/* HERO */}
      <section
        className="relative flex min-h-[440px] items-center justify-center bg-cover bg-center px-5 py-20 text-center"
        style={{
          backgroundImage: `linear-gradient(rgba(25,35,27,.72),rgba(25,35,27,.72)),url('${trip.image}')`,
        }}
      >
        <div className="max-w-3xl">
          <p className="text-xs font-black uppercase tracking-[0.3em] text-[#f3cf8b]">
            EXPLORE YOUR TRAVEL STYLE
          </p>

          <h1 className="mt-5 font-serif text-4xl font-black text-[#fff1d6] md:text-6xl">
            {trip.title}
          </h1>

          <p className="mt-4 font-serif text-xl italic text-[#e68b5e] md:text-2xl">
            {trip.subtitle}
          </p>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-[#f5e9d3] md:text-base">
            {trip.description}
          </p>

          <a
            href="/#trips"
            className="mt-8 inline-flex rounded-full bg-[#a84627] px-8 py-3 text-sm font-bold text-white transition hover:bg-[#78331e]"
          >
            Explore Upcoming Trips →
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-10">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.25em] text-[#a84627]">
              DISCOVER THE EXPERIENCE
            </p>

            <h2 className="mt-4 font-serif text-3xl font-black md:text-4xl">
              What Are{" "}
              <span className="italic text-[#a84627]">
                {trip.title}?
              </span>
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#665c4d] md:text-base">
              {trip.description}
            </p>

            <p className="mt-4 text-sm leading-8 text-[#665c4d]">
              At Stranger To Squad, we believe every journey is an opportunity
              to explore, connect with new people and create unforgettable
              memories.
            </p>
          </div>

          <img
            src={trip.gallery[0]}
            alt={trip.title}
            className="h-[340px] w-full rounded-xl border-[8px] border-[#fff5e2] object-cover shadow-xl"
          />
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="bg-[#293a2e] px-5 py-16 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-xs font-black uppercase tracking-[0.25em] text-[#e6c68e]">
              WHAT YOU CAN EXPERIENCE
            </p>

            <h2 className="mt-4 font-serif text-3xl font-black text-[#fff1d6] md:text-4xl">
              Trip Highlights
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {trip.highlights.map((item, index) => (
              <div
                key={item}
                className="rounded-xl border border-[#e6c68e]/30 bg-[#1e3025] p-6"
              >
                <span className="text-3xl text-[#e6c68e]">
                  0{index + 1}
                </span>
                <h3 className="mt-4 font-serif text-lg font-bold text-[#fff1d6]">
                  {item}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-10">
        <div className="text-center">
          <p className="text-xs font-black uppercase tracking-[0.25em] text-[#a84627]">
            TRAVEL INSPIRATION
          </p>
          <h2 className="mt-4 font-serif text-3xl font-black md:text-4xl">
            Explore the <span className="italic text-[#a84627]">Gallery</span>
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {trip.gallery.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`${trip.title} experience ${index + 1}`}
              className="h-64 w-full rounded-xl border-[6px] border-[#fff5e2] object-cover shadow-md transition duration-500 hover:-translate-y-1"
            />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#e9d8b8] px-5 py-16 text-center">
        <p className="text-xs font-black uppercase tracking-[0.25em] text-[#a84627]">
          YOUR NEXT ADVENTURE STARTS HERE
        </p>

        <h2 className="mx-auto mt-4 max-w-3xl font-serif text-3xl font-black md:text-4xl">
          Ready to Experience {trip.title}?
        </h2>

        <p className="mt-4 text-sm text-[#665c4d]">
          Explore our upcoming trips and find your next squad.
        </p>

        <Link
          href="/trips"
          className="mt-7 inline-flex rounded-full bg-[#a84627] px-8 py-3 text-sm font-bold text-white transition hover:bg-[#78331e]"
        >
          View All Trips →
        </Link>
      </section>

      <footer className="bg-[#281707] px-5 py-8 text-center text-sm text-[#d9cbb0]">
        © 2025 Stranger To Squad. All rights reserved.
        <div className="mt-3">
          <Link href="/" className="text-[#e68b5e] hover:underline">
            Home
          </Link>
        </div>
      </footer>
    </main>
  );
}
