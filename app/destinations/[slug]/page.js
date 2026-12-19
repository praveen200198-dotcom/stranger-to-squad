
"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

const WHATSAPP_NUMBER = "918220412985";

const destinations = {
  munnar: {
    name: "Munnar",
    tagline: "Misty hills, tea gardens and refreshing mountain air",
    intro: "Explore the rolling tea plantations, cool climate, waterfalls and scenic viewpoints of Munnar.",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=90",
    spots: [
      ["Eravikulam National Park", "A beautiful high-altitude national park known for its rolling grasslands, mountain scenery and Nilgiri tahr.", "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85"],
      ["Mattupetty Dam", "Enjoy calm lake views surrounded by green hills. Boating may be available depending on local operations.", "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85"],
      ["Top Station", "A popular viewpoint for wide mountain panoramas and beautiful cloud formations.", "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85"],
      ["Tea Museum", "Learn about Munnar's tea-growing history and how tea is processed.", "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1000&q=85"],
      ["Attukad Waterfalls", "A scenic waterfall surrounded by lush greenery, especially attractive during the rainy season.", "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=85"],
      ["Kundala Lake", "A peaceful lake surrounded by hills, ideal for a relaxed stop and photographs.", "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=85"]
    ]
  },

  ooty: {
    name: "Ooty",
    tagline: "Queen of hill stations",
    intro: "Discover gardens, lakes, viewpoints and the charm of the Nilgiri mountain railway.",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1600&q=90",
    spots: [
      ["Ooty Botanical Garden", "A landscaped garden with a wide variety of plants, lawns and walking paths.", "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=85"],
      ["Ooty Lake", "A popular lake for boating and relaxed time with scenic surroundings.", "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=85"],
      ["Doddabetta Peak", "Enjoy sweeping views of the Nilgiri hills from one of the region's best-known viewpoints.", "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85"],
      ["Rose Garden", "Explore colourful rose varieties and landscaped garden paths.", "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1000&q=85"],
      ["Pykara Lake and Falls", "A scenic area known for its lake, forest views and waterfalls.", "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=85"],
      ["Nilgiri Mountain Railway", "Experience the heritage mountain train route through tunnels, bridges and tea country.", "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1000&q=85"]
    ]
  },

  kodaikanal: {
    name: "Kodaikanal",
    tagline: "The princess of hill stations",
    intro: "Enjoy cool weather, forest walks, lakes and spectacular viewpoints in the Palani Hills.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=90",
    spots: [
      ["Kodaikanal Lake", "A star-shaped lake at the heart of town, popular for boating and cycling.", "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=85"],
      ["Coaker's Walk", "A beautiful paved walking path with valley views on clear days.", "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85"],
      ["Pillar Rocks", "Three giant rock pillars rising above a green valley, creating a dramatic viewpoint.", "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85"],
      ["Bryant Park", "A well-maintained botanical garden known for seasonal flowers and greenery.", "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=85"],
      ["Silver Cascade Falls", "A roadside waterfall formed by the overflow of Kodaikanal Lake.", "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=85"],
      ["Pine Forest", "A photogenic stretch of tall pine trees with peaceful walking areas.", "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=85"]
    ]
  },

  pondicherry: {
    name: "Pondicherry",
    tagline: "French streets, coastal views and café culture",
    intro: "Explore colourful heritage streets, peaceful beaches, promenades and local cafés.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=90",
    spots: [
      ["Promenade Beach", "A lively seaside promenade for an early morning or evening walk.", "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=85"],
      ["White Town", "Walk through heritage streets lined with colourful colonial-era buildings and cafés.", "https://images.unsplash.com/photo-1511818966892-d7d671e672a1?auto=format&fit=crop&w=1000&q=85"],
      ["Paradise Beach", "A popular sandy beach reached by boat, known for its coastal scenery.", "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1000&q=85"],
      ["Auroville", "Visit the international township and learn about its community and architecture.", "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1000&q=85"],
      ["Serenity Beach", "A relaxed coastal spot popular for sunrise views and surfing conditions when suitable.", "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=1000&q=85"],
      ["Basilica of the Sacred Heart", "Admire the architecture and stained-glass details of this historic church.", "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1000&q=85"]
    ]
  },

  yercaud: {
    name: "Yercaud",
    tagline: "A peaceful hill escape in the Shevaroy Hills",
    intro: "Discover coffee estates, forest roads, viewpoints and a calm lakeside atmosphere.",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1600&q=90",
    spots: [
      ["Yercaud Lake", "A central lake surrounded by gardens and walking areas, with boating options.", "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=85"],
      ["Lady's Seat", "A well-known viewpoint overlooking the plains and winding mountain roads.", "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85"],
      ["Pagoda Point", "A scenic viewpoint offering broad views across the surrounding landscape.", "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85"],
      ["Kiliyur Falls", "A waterfall reached by a nature trail; access and water flow vary by season.", "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=85"],
      ["Botanical Garden", "Explore local plant collections and landscaped green spaces.", "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=85"],
      ["Shevaroy Temple View", "Visit the hilltop temple area and enjoy the surrounding hill scenery.", "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=85"]
    ]
  },

  coorg: {
    name: "Coorg",
    tagline: "Coffee country, waterfalls and green landscapes",
    intro: "Experience coffee plantations, forest scenery, waterfalls and the culture of Kodagu.",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1600&q=90",
    spots: [
      ["Abbey Falls", "A popular waterfall surrounded by lush plantation greenery.", "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=85"],
      ["Raja's Seat", "A garden viewpoint known for sunset views over the hills.", "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85"],
      ["Dubare Elephant Camp", "A riverside nature and wildlife experience; check current visitor activities before visiting.", "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1000&q=85"],
      ["Talacauvery", "A revered source area of the River Kaveri set in the scenic Brahmagiri hills.", "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85"],
      ["Nisargadhama", "A forested island area with bamboo groves and nature walks.", "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=85"],
      ["Coffee Plantation Tour", "Learn about coffee cultivation and enjoy the landscape of Coorg's estates.", "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1000&q=85"]
    ]
  }
};

export default function DestinationPage() {
  const params = useParams();
  const slug = String(params?.slug || "").toLowerCase();
  const place = destinations[slug];

  if (!place) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0b1424] px-5 text-center text-white">
        <div>
          <h1 className="font-serif text-3xl font-bold">Destination not found</h1>
          <p className="mt-3 text-slate-300">Please choose a destination from our homepage.</p>
          <Link href="/#destinations" className="mt-6 inline-flex rounded-full bg-[#f7931e] px-6 py-3 font-bold text-[#0b1424]">Back to destinations</Link>
        </div>
      </main>
    );
  }

  const message = encodeURIComponent(`Hi Stranger To Squad, I am interested in a trip to ${place.name}. Please share the trip details.`);

  return (
    <main className="min-h-screen bg-white text-[#0b1424]">
      <header className="sticky top-0 z-40 border-b border-slate-700 bg-[#0b1424]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <Link href="/" className="font-serif text-lg font-black text-white">
            STRANGER <span className="text-[#f7931e]">TO SQUAD</span>
          </Link>
          <Link href="/#destinations" className="text-sm font-bold text-[#f7931e] hover:text-white">
            ← All Destinations
          </Link>
        </div>
      </header>

      <section
        className="relative flex min-h-[360px] items-end bg-cover bg-center px-5 py-14 md:min-h-[480px] md:px-10"
        style={{
          backgroundImage: `linear-gradient(0deg,rgba(11,20,36,.92),rgba(11,20,36,.12)),url('${place.image}')`
        }}
      >
        <div className="mx-auto w-full max-w-7xl">
          <p className="text-xs font-black uppercase tracking-[.3em] text-[#f7931e]">
            Explore India with the squad
          </p>
          <h1 className="mt-3 font-serif text-5xl font-black text-white md:text-7xl">
            {place.name}
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-slate-200">
            {place.tagline}
          </p>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`}
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex rounded-full bg-[#f7931e] px-7 py-3.5 font-bold text-[#0b1424] transition hover:bg-[#ffad42]"
          >
            Enquire About {place.name} ↗
          </a>
        </div>
      </section>

      <section className="px-5 py-14 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="text-xs font-black uppercase tracking-[.28em] text-[#f7931e]">
              Discover the destination
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold md:text-4xl">
              Popular places in <span className="italic text-[#f7931e]">{place.name}</span>
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 md:text-base">
              {place.intro}
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {place.spots.map(([name, description, image], index) => (
              <article
                key={name}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={image}
                    alt={`${name}, ${place.name}`}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    loading={index > 2 ? "lazy" : "eager"}
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-[#f7931e] px-3 py-1.5 text-xs font-black text-[#0b1424]">
                    Spot {index + 1}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-xl font-black">{name}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 rounded-2xl bg-[#0b1424] px-6 py-10 text-center md:px-10">
            <p className="text-xs font-black uppercase tracking-[.25em] text-[#f7931e]">
              Ready to explore?
            </p>
            <h2 className="mt-3 font-serif text-2xl font-black text-white md:text-3xl">
              Let's plan your {place.name} trip together.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-300">
              Contact our team for itinerary, dates, inclusions and group availability.
            </p>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex rounded-full bg-[#f7931e] px-7 py-3.5 font-bold text-[#0b1424] hover:bg-[#ffad42]"
            >
              Send Trip Enquiry on WhatsApp ↗
            </a>
            <div>
              <Link href="/trips" className="mt-5 inline-block text-sm font-bold text-white underline underline-offset-4">
                View upcoming trips
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#0b1424] px-5 py-6 text-center text-xs text-slate-400">
        © 2024 Stranger To Squad. All rights reserved.
      </footer>
    </main>
  );
}
