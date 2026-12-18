
import Link from "next/link";

const WHATSAPP_URL =
  "https://wa.me/918220412985?text=Hi%20Stranger%20To%20Squad%2C%20I%20would%20like%20to%20know%20about%20your%20experiences.";

const experienceData = {
  trekking: {
    title: "Trekking",
    highlight: "Beyond the Trail",
    eyebrow: "STEP INTO THE WILD",
    intro: "Trekking is a journey on foot through natural trails, hills, forests and mountain landscapes. It is a chance to enjoy the outdoors, challenge yourself at your own pace and share the experience with your squad.",
    hero: "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=2000&q=90",
    image1: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85",
    image2: "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1200&q=85",
    what: [
      ["Walk through nature", "Follow scenic paths through hills, valleys, forests and beautiful landscapes."],
      ["Enjoy the views", "Pause along the route to enjoy viewpoints, fresh air and natural surroundings."],
      ["Move at your own pace", "A trek is about the journey, not a race. Follow the trip leader's instructions."],
      ["Share the experience", "Encourage one another, meet fellow travellers and make memories along the trail."]
    ],
    essentials: ["Comfortable trekking shoes", "Weather-appropriate clothing", "Water bottle and personal snacks", "Small backpack", "Personal medication if needed", "Sun protection and rain layer"],
    safety: ["Choose a trek that matches your fitness and experience level.", "Follow the trip leader and stay with the group.", "Do not leave marked trails or enter restricted areas.", "Carry enough water and follow hydration guidance.", "Check the weather and trip instructions before departure."],
    faq: [
      ["Do I need trekking experience?", "Not always. Some routes are suitable for beginners, while others require more stamina and experience. Check the difficulty level before booking."],
      ["What should I wear?", "Wear comfortable clothing and suitable shoes with a good grip."],
      ["Can I join alone?", "Yes. You can enquire as a solo traveller and meet other members during the trip."],
      ["Are all treks beginner-friendly?", "No. Difficulty varies by route, distance, terrain and weather."]
    ]
  },

  camping: {
    title: "Camping",
    highlight: "Under the Stars",
    eyebrow: "SLEEP CLOSER TO NATURE",
    intro: "Camping is an outdoor stay where you spend time in a natural setting, often in a tent or designated campsite. Enjoy the calm of the outdoors, conversations with your squad and a night away from your usual routine.",
    hero: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=2000&q=90",
    image1: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85",
    image2: "https://images.unsplash.com/photo-1445308394109-4ec2920981b1?auto=format&fit=crop&w=1200&q=85",
    what: [
      ["Settle into camp", "Arrive at the designated campsite and get familiar with the facilities."],
      ["Enjoy the outdoors", "Spend time in nature, relax and take in the scenery."],
      ["Squad activities", "Enjoy group games, conversations and shared activities depending on the trip plan."],
      ["A different kind of night", "Experience an outdoor evening while following campsite rules."]
    ],
    essentials: ["Comfortable outdoor clothing", "Light jacket or warm layer", "Personal toiletries and towel", "Reusable water bottle", "Torch or headlamp", "Personal medication"],
    safety: ["Camp only in designated areas and follow campsite rules.", "Keep the campsite clean and dispose of waste responsibly.", "Do not approach wildlife or feed animals.", "Follow fire-safety instructions.", "Keep your group informed if you step away."],
    faq: [
      ["Will tents be provided?", "This depends on the individual trip. Check the inclusions before booking."],
      ["Can beginners join camping trips?", "Many camping experiences are suitable for first-timers. Read the trip description."],
      ["What about washrooms and food?", "Facilities and meal arrangements vary by campsite and trip."],
      ["Can I come alone?", "Yes. Solo travellers can enquire and join the group subject to availability."]
    ]
  },

  sightseeing: {
    title: "Sightseeing",
    highlight: "See More Together",
    eyebrow: "DISCOVER EVERY CORNER",
    intro: "Sightseeing is about exploring the highlights of a destination: scenic viewpoints, landmarks, local streets, beaches, heritage spots and cultural attractions. Discover a place at a comfortable pace with fellow travellers.",
    hero: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=2000&q=90",
    image1: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85",
    image2: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85",
    what: [
      ["Explore local highlights", "Visit selected attractions and discover what makes each destination special."],
      ["Enjoy scenic stops", "Take time for viewpoints, landscapes and memorable photo moments."],
      ["Discover local culture", "Experience local food, traditions and the character of each place."],
      ["Travel as a group", "Share the journey, exchange recommendations and explore with new travel buddies."]
    ],
    essentials: ["Comfortable walking shoes", "Weather-appropriate clothing", "Phone or camera", "Reusable water bottle", "Sun protection", "Personal identification if requested"],
    safety: ["Follow the itinerary and meeting times shared by the coordinator.", "Respect local customs and photography restrictions.", "Stay aware of traffic and surroundings.", "Keep personal belongings secure.", "Use designated access routes and follow site rules."],
    faq: [
      ["Is sightseeing physically demanding?", "It depends on the destination. Some trips involve short walks, while others include longer walking routes."],
      ["Will entry tickets be included?", "Inclusions differ by trip. Check the individual itinerary."],
      ["Can the itinerary change?", "Routes and timings may change due to weather or local conditions."],
      ["Can I join as a solo traveller?", "Yes. You can enquire about joining an available group sightseeing trip."]
    ]
  },

  "group-fun": {
    title: "Group Fun",
    highlight: "Strangers to Friends",
    eyebrow: "GOOD PEOPLE. GREAT MEMORIES.",
    intro: "Group Fun is all about the people you meet along the way. Join shared travel experiences, group games and relaxed conversations. You may arrive not knowing anyone, but leave with new connections and stories to share.",
    hero: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=2000&q=90",
    image1: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=85",
    image2: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1200&q=85",
    what: [
      ["Meet new people", "Get to know fellow travellers from different backgrounds and places."],
      ["Enjoy group activities", "Take part in games and activities planned for the group."],
      ["Share travel moments", "Enjoy conversations, food stops, photographs and experiences together."],
      ["Build connections", "Create friendships and memories that can continue after the journey."]
    ],
    essentials: ["An open and friendly attitude", "Comfortable clothing", "Phone and power bank", "Reusable water bottle", "Trip-specific items", "Respect for everyone's comfort and boundaries"],
    safety: ["Treat every traveller with respect and kindness.", "Respect personal space, consent and individual boundaries.", "Follow the coordinator's instructions and meeting points.", "Look after your belongings.", "Speak to the trip coordinator if you need help."],
    faq: [
      ["Do I need to bring friends?", "No. You can enquire on your own and meet other travellers."],
      ["What if I am shy?", "Join conversations and activities at your own pace. There is no pressure."],
      ["Are group activities compulsory?", "Activities depend on the trip plan. Participation should be comfortable and voluntary."],
      ["Is Group Fun a separate trip?", "It can be part of different trip formats. Check upcoming trip details."]
    ]
  }
};

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-8">
      <p className="mb-2 text-[10px] font-black uppercase tracking-[0.28em] text-[#a84627]">
        — {eyebrow} —
      </p>
      <h2 className="font-serif text-3xl font-black text-[#302b21] md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 max-w-2xl text-sm leading-7 text-[#665a47]">
          {description}
        </p>
      )}
    </div>
  );
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const experience = experienceData[slug];

  return {
    title: experience
      ? `${experience.title} Experiences | Stranger To Squad`
      : "Experience | Stranger To Squad",
    description: experience?.intro || "Explore experiences with Stranger To Squad."
  };
}

export default async function ExperienceDetailsPage({ params }) {
  const { slug } = await params;
  const experience = experienceData[slug];

  if (!experience) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f4e8d0] px-5">
        <div className="max-w-lg text-center">
          <p className="text-5xl">🧭</p>
          <h1 className="mt-4 font-serif text-3xl font-black text-[#29271f]">
            Experience not found
          </h1>
          <p className="mt-3 text-sm leading-7 text-[#665c4d]">
            This experience page may have moved. Explore all our experiences from the home page.
          </p>
          <Link href="/#activities" className="mt-6 inline-flex rounded-full bg-[#a84627] px-6 py-3 text-sm font-bold text-white">
            Back to Experiences
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f4e8d0] text-[#29271f]">

      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-[#b99a6b]/50 bg-[#f5e9d3]/95 shadow-sm backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-10">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#a84627] bg-[#a84627] font-serif text-xl font-bold text-[#fff1d6]">
              SS
            </span>
            <span>
              <span className="block font-serif text-lg font-black tracking-wide">
                STRANGER <span className="text-[#a84627]">TO SQUAD</span>
              </span>
              <span className="block text-[9px] font-bold tracking-[0.25em] text-[#75654e]">
                MEET · EXPLORE · BELONG
              </span>
            </span>
          </Link>
          <Link href="/#activities" className="text-sm font-bold text-[#78331e] hover:text-[#a84627]">
            ← All Experiences
          </Link>
        </div>
      </header>

      {/* HERO */}
      <section
        className="relative flex min-h-[420px] items-end bg-cover bg-center px-5 py-16 md:min-h-[540px] md:px-10"
        style={{
          backgroundImage: `linear-gradient(90deg,rgba(25,34,27,.82),rgba(25,34,27,.38)),url('${experience.hero}')`
        }}
      >
        <div className="mx-auto w-full max-w-7xl">
          <p className="mb-4 text-xs font-black uppercase tracking-[0.3em] text-[#f3cf8b]">
            {experience.eyebrow}
          </p>
          <h1 className="font-serif text-5xl font-black text-[#fff1d6] md:text-7xl">
            {experience.title}
            <br />
            <span className="italic text-[#e68b5e]">{experience.highlight}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-sm leading-8 text-[#f7e9d0] md:text-lg">
            {experience.intro}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/trips" className="rounded-full bg-[#a84627] px-7 py-3 text-sm font-bold text-[#fff4df] shadow-md hover:bg-[#78331e]">
              Explore Upcoming Trips →
            </Link>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="rounded-full border border-[#f5dfb4] px-7 py-3 text-sm font-bold text-[#fff1d6] hover:bg-[#f5dfb4] hover:text-[#29271f]">
              Ask Us on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* WHAT IS THIS EXPERIENCE */}
      <section className="mx-auto max-w-7xl px-5 py-14 md:px-10 md:py-20">
        <SectionHeading
          eyebrow={`GET TO KNOW ${experience.title}`}
          title={`What is ${experience.title.toLowerCase()}?`}
          description={experience.intro}
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {experience.what.map(([title, description], index) => (
            <article key={title} className="rounded-xl border border-[#c9b18a] bg-[#fff5e2] p-6 shadow-sm">
              <span className="font-serif text-3xl font-black text-[#a84627]">0{index + 1}</span>
              <h3 className="mt-4 font-serif text-lg font-black">{title}</h3>
              <p className="mt-2 text-sm leading-7 text-[#665a47]">{description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* EXPERIENCE DETAILS */}
      <section className="border-y border-[#c6ad82] bg-[#e9d8b8] px-5 py-14 md:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-8 md:grid-cols-2">
          <div className="overflow-hidden rounded-xl border-[8px] border-[#fff5e2] shadow-lg">
            <img src={experience.image1} alt={`${experience.title} scenery`} className="h-[280px] w-full object-cover md:h-[380px]" />
          </div>
          <div>
            <SectionHeading eyebrow="THE EXPERIENCE" title="What can you expect?" />
            <div className="space-y-5">
              {experience.what.map(([title, description]) => (
                <div key={title}>
                  <h3 className="font-serif text-base font-black text-[#302b21]">{title}</h3>
                  <p className="mt-1 text-sm leading-7 text-[#665a47]">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ESSENTIALS */}
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-2 md:px-10 md:py-20">
        <div>
          <SectionHeading
            eyebrow="BE PREPARED"
            title="What should you bring?"
            description="Use this as a general checklist. Final requirements may vary by destination and trip itinerary."
          />
          <ul className="space-y-3">
            {experience.essentials.map((item) => (
              <li key={item} className="flex gap-3 rounded-lg bg-[#fff5e2] px-4 py-3 text-sm leading-6 text-[#514633]">
                <span className="font-bold text-[#a84627]">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="overflow-hidden rounded-xl border-[8px] border-[#fff5e2] shadow-lg">
          <img src={experience.image2} alt={`${experience.title} travel group`} className="h-full min-h-[320px] w-full object-cover" />
        </div>
      </section>

      {/* SAFETY */}
      <section className="bg-[#293a2e] px-5 py-14 text-[#f8edda] md:px-10 md:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="mb-2 text-[10px] font-black uppercase tracking-[0.28em] text-[#e68b5e]">
            TRAVEL RESPONSIBLY
          </p>
          <h2 className="font-serif text-3xl font-black md:text-4xl">
            Safety comes first.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#e5d7bd]">
            Every destination and activity is different. Always read the trip-specific instructions and follow the coordinator's guidance.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {experience.safety.map((item, index) => (
              <div key={item} className="rounded-xl border border-[#d2b98b]/40 bg-[#1e3025] p-5">
                <span className="font-serif text-2xl font-black text-[#e6c68e]">0{index + 1}</span>
                <p className="mt-3 text-sm leading-7 text-[#f0e3cb]">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-5 py-14 md:py-20">
        <SectionHeading
          eyebrow="GOOD TO KNOW"
          title="Frequently asked questions"
          description={`A few things travellers often want to know about ${experience.title.toLowerCase()}.`}
        />
        <div className="space-y-3">
          {experience.faq.map(([question, answer]) => (
            <details key={question} className="group rounded-xl border border-[#c9b18a] bg-[#fff5e2] p-5">
              <summary className="cursor-pointer list-none font-serif font-black text-[#302b21]">
                <span className="flex items-center justify-between gap-4">
                  {question}
                  <span className="text-xl text-[#a84627] transition group-open:rotate-45">+</span>
                </span>
              </summary>
              <p className="mt-4 border-t border-[#d8c5a4] pt-4 text-sm leading-7 text-[#665a47]">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#e9d8b8] px-5 py-16 text-center md:px-10">
        <p className="text-xs font-black uppercase tracking-[0.28em] text-[#a84627]">
          YOUR NEXT STORY STARTS HERE
        </p>
        <h2 className="mx-auto mt-4 max-w-3xl font-serif text-3xl font-black text-[#302b21] md:text-5xl">
          Ready to experience {experience.title.toLowerCase()} with your squad?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#665a47]">
          Explore our upcoming trips or contact our team to know more about the experience, itinerary and availability.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/trips" className="rounded-full bg-[#a84627] px-7 py-3 text-sm font-bold text-[#fff4df] hover:bg-[#78331e]">
            View Upcoming Trips
          </Link>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="rounded-full border border-[#26382c] px-7 py-3 text-sm font-bold text-[#26382c] hover:bg-[#26382c] hover:text-[#f5dfb4]">
            WhatsApp Enquiry
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#281707] px-5 py-8 text-center text-sm text-[#d9cbb0]">
        <Link href="/" className="font-serif font-black text-[#f5e7cc]">
          STRANGER TO SQUAD
        </Link>
        <p className="mt-2 text-xs">MEET · EXPLORE · BELONG</p>
        <p className="mt-4 text-xs text-[#cbb995]">
          © 2026 Stranger To Squad. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
