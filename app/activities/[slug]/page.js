
import Link from "next/link";
import { notFound } from "next/navigation";

const activities = {
  "city-tour": {
    name: "City Tour",
    icon: "🏙️",
    subtitle: "Discover Cities. Experience Culture.",
    image:
      "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1800&q=85",
    description:
      "A City Tour is an opportunity to explore a city's famous attractions, historic landmarks, local markets, streets and culture. Discover the character of a destination with your squad. Whether you enjoy architecture, food, shopping or photography, a city tour offers something interesting at every stop.",
    experiences: [
      "Visit famous landmarks",
      "Explore local markets",
      "Taste local food",
      "Discover heritage locations",
      "Capture memorable photographs",
      "Experience local culture",
    ],
    suitable: "Friends, solo travellers, couples and families.",
  },

  trekking: {
    name: "Trekking",
    icon: "🥾",
    subtitle: "Walk Into Adventure.",
    image:
      "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1800&q=85",
    description:
      "Trekking means exploring natural trails, hills and mountains on foot. Enjoy fresh air, scenic views and an adventurous journey with fellow travellers. It is a wonderful opportunity to challenge yourself, enjoy nature and create unforgettable memories with your squad.",
    experiences: [
      "Mountain trails",
      "Nature walks",
      "Scenic viewpoints",
      "Outdoor adventure",
      "Group trekking experiences",
      "Beautiful landscape photography",
    ],
    suitable: "Adventure lovers and travellers who enjoy walking outdoors. Fitness and difficulty requirements depend on the trail.",
  },

  "jungle-safari": {
    name: "Jungle Safari",
    icon: "🦁",
    subtitle: "Explore The Wild.",
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1800&q=85",
    description:
      "Explore forest and wildlife areas through an authorised safari experience. Discover beautiful landscapes, learn about wildlife and observe animals and birds in their natural habitat. Every safari is a unique experience. Wildlife sightings are not guaranteed.",
    experiences: [
      "Authorised wildlife safari",
      "Forest landscapes",
      "Bird watching",
      "Nature photography",
      "Wildlife awareness",
      "Explore natural habitats",
    ],
    suitable: "Nature enthusiasts, wildlife lovers, photographers and families, subject to safari rules.",
  },

  cycling: {
    name: "Cycling",
    icon: "🚴",
    subtitle: "Explore On Two Wheels.",
    image:
      "https://images.unsplash.com/photo-1541625602330-2277a4c46182?auto=format&fit=crop&w=1800&q=85",
    description:
      "Discover destinations on two wheels. Enjoy refreshing rides through scenic roads, countryside routes and designated cycling trails. Cycling is a fun way to stay active, explore new surroundings and enjoy the journey together.",
    experiences: [
      "Group cycling",
      "Scenic cycling routes",
      "Countryside exploration",
      "Outdoor fitness",
      "Photo stops",
      "Team cycling experiences",
    ],
    suitable: "People who enjoy cycling and outdoor activities. Route difficulty depends on the location.",
  },

  hiking: {
    name: "Hiking",
    icon: "⛰️",
    subtitle: "Take The Scenic Route.",
    image:
      "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1800&q=85",
    description:
      "Hiking is walking through natural trails, hills and countryside paths. It is a wonderful way to enjoy nature at a relaxed pace. Discover beautiful landscapes, breathe fresh air and enjoy the outdoors with your travel group.",
    experiences: [
      "Nature trails",
      "Hill walks",
      "Beautiful viewpoints",
      "Fresh air",
      "Outdoor exploration",
      "Landscape photography",
    ],
    suitable: "Beginners and experienced outdoor enthusiasts, depending on the selected trail.",
  },

  boating: {
    name: "Boating",
    icon: "🚣",
    subtitle: "Relax On The Water.",
    image:
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1800&q=85",
    description:
      "Enjoy a boating experience at lakes, rivers and designated water destinations. Relax on the water, enjoy scenic views and spend quality time with your squad. All boating activities should follow local operator instructions and safety requirements.",
    experiences: [
      "Lake rides",
      "Scenic water views",
      "Relaxing experiences",
      "Photography",
      "Group activities",
      "Enjoy peaceful surroundings",
    ],
    suitable: "Friends, couples and families, subject to the boat operator's age and safety rules.",
  },
};

export default async function ActivityPage({ params }) {
  const { slug } = await params;
  const activity = activities[slug];

  if (!activity) {
    notFound();
  }

  const whatsappMessage = encodeURIComponent(
    `Hi Stranger To Squad! I am interested in ${activity.name}. Please share more details about upcoming trips and availability.`
  );

  return (
    <main className="min-h-screen bg-[#f4e8d0] text-[#29271f]">

      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-[#b99a6b]/40 bg-[#f5e9d3]/95 px-5 py-4 shadow-sm backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link href="/" className="font-serif text-xl font-black tracking-wide">
            STRANGER <span className="text-[#a84627]">TO SQUAD</span>
            <p className="mt-1 text-[9px] font-bold tracking-[0.25em] text-[#75654e]">
              MEET · EXPLORE · BELONG
            </p>
          </Link>

          <div className="flex items-center gap-5">
            <Link
              href="/"
              className="text-sm font-bold text-[#423b30] hover:text-[#a84627]"
            >
              Home
            </Link>

            <Link
              href="/trips"
              className="rounded-full bg-[#a84627] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#78331e]"
            >
              Explore Trips
            </Link>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section
        className="relative flex min-h-[420px] items-center justify-center bg-cover bg-center px-5 py-20 text-center"
        style={{
          backgroundImage: `linear-gradient(rgba(25,35,27,.72),rgba(25,35,27,.72)),url('${activity.image}')`,
        }}
      >
        <div className="relative z-10 mx-auto max-w-4xl">
          <div className="text-6xl md:text-7xl">
            {activity.icon}
          </div>

          <p className="mt-6 text-xs font-black uppercase tracking-[0.3em] text-[#e6c68e]">
            STRANGER TO SQUAD EXPERIENCES
          </p>

          <h1 className="mt-4 font-serif text-4xl font-black text-[#fff1d6] md:text-6xl">
            {activity.name}
          </h1>

          <p className="mt-5 font-serif text-lg italic text-[#e6c68e] md:text-2xl">
            {activity.subtitle}
          </p>

          <div className="mt-8">
            <a
              href="#experience"
              className="inline-flex rounded-full bg-[#a84627] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#78331e]"
            >
              Discover This Experience
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT ACTIVITY */}
      <section
        id="experience"
        className="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 md:py-20"
      >
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-black uppercase tracking-[0.25em] text-[#a84627]">
            ABOUT THIS EXPERIENCE
          </p>

          <h2 className="mt-4 font-serif text-3xl font-bold text-[#302b21] md:text-4xl">
            What is {activity.name}?
          </h2>

          <p className="mt-6 text-base leading-8 text-[#665a47] md:text-lg">
            {activity.description}
          </p>
        </div>
      </section>

      {/* EXPERIENCES */}
      <section className="border-y border-[#c9ad7c] bg-[#ead9b9] px-5 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-xs font-black uppercase tracking-[0.25em] text-[#a84627]">
              THE HIGHLIGHTS
            </p>

            <h2 className="mt-4 font-serif text-3xl font-bold text-[#302b21] md:text-4xl">
              What You Can Experience
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#665a47]">
              Discover the special moments and activities that make this experience memorable.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {activity.experiences.map((item, index) => (
              <div
                key={item}
                className="rounded-xl border border-[#c9ad7c] bg-[#f8edda] p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#a84627] font-serif text-lg font-bold text-white">
                  {index + 1}
                </div>

                <h3 className="mt-4 font-serif text-lg font-bold text-[#302b21]">
                  {item}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHO CAN JOIN */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="rounded-2xl border border-[#c9a979] bg-[#f8edda] p-7 shadow-sm md:p-10">
          <div className="grid items-center gap-6 md:grid-cols-[auto_1fr]">
            <div className="text-5xl">👥</div>

            <div>
              <p className="text-xs font-black uppercase tracking-[0.25em] text-[#a84627]">
                WHO CAN JOIN?
              </p>

              <h2 className="mt-2 font-serif text-2xl font-bold text-[#302b21]">
                An Experience For Everyone
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#665a47]">
                {activity.suitable}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#293a2e] px-5 py-16 text-center text-[#fff1d6]">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-black uppercase tracking-[0.25em] text-[#e6c68e]">
            YOUR NEXT ADVENTURE STARTS HERE
          </p>

          <h2 className="mt-4 font-serif text-3xl font-bold md:text-4xl">
            Ready For Your Next Adventure?
          </h2>

          <p className="mt-4 text-sm leading-7 text-[#e5d7bd]">
            Come alone or bring your friends. Meet new people and experience something unforgettable with Stranger To Squad.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href={`https://wa.me/918220412985?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-full bg-[#a84627] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#78331e]"
            >
              Enquire on WhatsApp
            </a>

            <Link
              href="/trips"
              className="inline-flex rounded-full border border-[#e6c68e] px-7 py-3 text-sm font-bold text-[#f5dfb4] transition hover:bg-[#e6c68e] hover:text-[#293a2e]"
            >
              View All Trips
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#281707] px-5 py-8 text-center text-[#d9cbb0]">
        <Link href="/" className="font-serif text-lg font-black text-[#f5e7cc]">
          STRANGER <span className="text-[#e68b5e]">TO SQUAD</span>
        </Link>

        <p className="mt-3 text-xs">
          MEET · EXPLORE · BELONG
        </p>

        <p className="mt-5 text-xs text-[#cbb995]">
          © {new Date().getFullYear()} Stranger To Squad. All rights reserved.
        </p>
      </footer>

    </main>
  );
}
