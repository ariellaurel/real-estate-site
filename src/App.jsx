import React, { useState } from "react";
import {
  Home,
  MapPin,
  Phone,
  Mail,
  Star,
  ChevronLeft,
  ChevronRight,
  BedDouble,
  Bath,
  Ruler,
  CheckCircle2,
  Calendar,
  Share2,
} from "lucide-react";

/* ============================================================
   LEARNING NOTES (read these as you go — delete before shipping)
   ------------------------------------------------------------
   This file is written like a normal React component, but every
   section is commented with WHY it's built that way. Since you
   already know programming (loops, functions, variables) from
   VB, think of it like this:

   - useState(x)      -> a variable that, when changed, makes the
                          page re-render automatically. No manual
                          "refresh the screen" step like in VB forms.
   - props            -> arguments passed into a function, except
                          the function returns UI instead of a value.
   - array.map(...)   -> a "for each" loop that returns UI instead
                          of just running code.
   - JSX (the HTML-ish -> just markup mixed into JavaScript. Curly
     stuff in {})        braces {} drop back into normal JS.
   ============================================================ */

/* ---------- DESIGN TOKENS ----------
   Centralizing colors/fonts here means you change the brand in
   ONE place instead of hunting through every section. This is
   the same instinct as putting constants at the top of a VB
   module instead of hardcoding values everywhere. */
const theme = {
  forest: "#a82929", // primary dark (header, footer, headline text)
  sand: "#EFE6D3", // page background
  brass: "#A9793F", // accent (buttons, underlines, badges)
  ink: "#23261F", // body text
  cream: "#FBF8F2", // card backgrounds
  rust: "#8C4A38", // sold badge
};

/* ---------- SAMPLE DATA ----------
   In a real build, this would come from a database or a CMS
   (Airtable, Sanity, a spreadsheet API — many freelance real
   estate sites literally run on a connected Google Sheet).
   For now it's a plain JS array so you can see the *shape*
   of the data your UI expects. */
const listings = [
  {
    ref: "REF-014B",
    title: "Modern Bungalow, Corner Lot",
    location: "Mariveles, Bataan",
    price: "₱6,850,000",
    beds: 3,
    baths: 2,
    sqm: 145,
    status: "For Sale",
    img: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80",
  },
  {
    ref: "REF-021A",
    title: "Seaview Townhouse",
    location: "Mariveles, Bataan",
    price: "₱4,200,000",
    beds: 2,
    baths: 2,
    sqm: 98,
    status: "For Sale",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
  },
  {
    ref: "REF-009C",
    title: "Family Home, Quiet Subdivision",
    location: "Balanga, Bataan",
    price: "₱5,500,000",
    beds: 4,
    baths: 3,
    sqm: 180,
    status: "For Sale",
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
  },
];

const soldListings = [
  {
    ref: "REF-002S",
    title: "Renovated Duplex",
    location: "Balanga, Bataan",
    price: "₱3,950,000",
    closedDate: "May 2026",
    img: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80",
  },
  {
    ref: "REF-006S",
    title: "Lot with Old Farmhouse",
    location: "Orion, Bataan",
    price: "₱2,300,000",
    closedDate: "March 2026",
    img: "https://images.unsplash.com/photo-1605146769289-440113cc3d00?w=800&q=80",
  },
];

const testimonials = [
  {
    name: "Marissa T.",
    quote:
      "She walked us through every step of the paperwork and never once made us feel rushed. We closed in six weeks.",
    role: "First-time buyer",
  },
  {
    name: "Ronald & Cathy D.",
    quote:
      "Sold our lot for more than we expected and handled three difficult buyer negotiations for us.",
    role: "Sellers, Orion",
  },
  {
    name: "Jun P.",
    quote:
      "Responded to messages within the hour, even on weekends. That mattered more than I expected.",
    role: "Buyer, Balanga",
  },
];

const updates = [
  {
    date: "Jul 2026",
    title: "Bataan home prices, mid-year check-in",
    excerpt:
      "A short look at how listing prices in Mariveles and Balanga have moved since January.",
  },
  {
    date: "Jun 2026",
    title: "Now serving Orion and Limay",
    excerpt:
      "Expanding coverage to two more municipalities — reach out if you're browsing in either area.",
  },
  {
    date: "May 2026",
    title: "3 documents buyers forget to bring",
    excerpt:
      "A quick checklist to save yourself a second trip to the registry of deeds.",
  },
];

/* ============================================================
   MAIN COMPONENT
   ============================================================ */
export default function RealEstateSite() {
  return (
    <div style={{ background: theme.sand, color: theme.ink }} className="min-h-screen w-full">
      {/* Google Fonts — a serif for personality (headlines), a clean
          sans for body copy, and a mono face for reference codes/specs
          so listing data reads like a real ledger. */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@500&display=swap');
        .font-display { font-family: 'Fraunces', serif; }
        .font-body { font-family: 'Inter', sans-serif; }
        .font-mono { font-family: 'IBM Plex Mono', monospace; }
      `}</style>

      <Header />
      <Hero />
      <Listings />
      <SoldListings />
      <About />
      <Testimonials />
      <Updates />
      <Contact />
      <Footer />
    </div>
  );
}

/* ---------- HEADER ---------- */
function Header() {
  const links = ["Listings", "Sold", "About", "Testimonials", "Updates", "Contact"];
  return (
    <header
      className="sticky top-0 z-50 w-full font-body"
      style={{ background: theme.forest }}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <span className="font-display text-xl tracking-wide" style={{ color: theme.sand }}>
          Elena Marasigan
        </span>
        <nav className="hidden md:flex gap-7 text-sm" style={{ color: theme.sand }}>
          {links.map((link) => (
            // .map() here is just a loop that turns each string into a
            // clickable link — this is the pattern you'll use constantly.
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="hover:opacity-70 transition-opacity"
            >
              {link}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="text-sm px-4 py-2 rounded-sm font-medium"
          style={{ background: theme.brass, color: theme.forest }}
        >
          Book a call
        </a>
      </div>
    </header>
  );
}

/* ---------- HERO ---------- */
function Hero() {
  return (
    <section className="max-w-6xl mx-auto px-6 pt-16 pb-20 grid md:grid-cols-2 gap-12 items-center font-body">
      <div>
        <p className="uppercase tracking-widest text-xs mb-4" style={{ color: theme.brass }}>
          Licensed Real Estate Broker
        </p>
        <h1 className="font-display text-5xl leading-tight mb-6" style={{ color: theme.forest }}>
          Buying or selling in Bataan shouldn't feel like guesswork.
        </h1>
        <p className="text-lg mb-8 max-w-md" style={{ color: theme.ink }}>
          15 years closing deals across Mariveles, Balanga, and Orion —
          straight answers, no pressure, paperwork handled properly.
        </p>
        <div className="flex gap-4">
          <a
            href="#listings"
            className="px-6 py-3 rounded-sm font-medium"
            style={{ background: theme.forest, color: theme.sand }}
          >
            View Listings
          </a>
          <a
            href="#contact"
            className="px-6 py-3 rounded-sm font-medium border"
            style={{ borderColor: theme.forest, color: theme.forest }}
          >
            Get a Free Valuation
          </a>
        </div>
      </div>
      <div
        className="w-full h-80 rounded-sm bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=80')",
        }}
      />
    </section>
  );
}

/* ---------- LISTINGS ----------
   This is the section to study first: it takes an ARRAY (the
   `listings` data above) and turns it into cards using .map().
   Add a new object to the array and a new card appears — you
   never touch the JSX again. That's the core idea of React. */
function Listings() {
  return (
    <section id="listings" className="max-w-6xl mx-auto px-6 py-16 font-body">
      <SectionHeading eyebrow="Available now" title="Current Listings" />
      <div className="grid md:grid-cols-3 gap-6 mt-10">
        {listings.map((home) => (
          <ListingCard key={home.ref} home={home} />
        ))}
      </div>
    </section>
  );
}

// A separate function that takes `home` as a PROP — this is the same
// idea as passing an argument into a VB Sub/Function, except this
// "function" returns visual markup instead of a calculated value.
function ListingCard({ home }) {
  return (
    <div className="rounded-sm overflow-hidden" style={{ background: theme.cream }}>
      <div
        className="h-48 bg-cover bg-center"
        style={{ backgroundImage: `url(${home.img})` }}
      />
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-display text-lg" style={{ color: theme.forest }}>
            {home.title}
          </h3>
          <span className="font-mono text-xs opacity-60">{home.ref}</span>
        </div>
        <p className="text-sm flex items-center gap-1 mb-3 opacity-70">
          <MapPin size={14} /> {home.location}
        </p>
        <p className="font-display text-xl mb-4" style={{ color: theme.brass }}>
          {home.price}
        </p>
        <div className="flex gap-4 text-sm opacity-80">
          <span className="flex items-center gap-1">
            <BedDouble size={14} /> {home.beds}
          </span>
          <span className="flex items-center gap-1">
            <Bath size={14} /> {home.baths}
          </span>
          <span className="flex items-center gap-1">
            <Ruler size={14} /> {home.sqm} sqm
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---------- SOLD ---------- */
function SoldListings() {
  return (
    <section id="sold" style={{ background: theme.forest }} className="py-16 font-body">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="Track record"
          title="Recently Sold"
          light
        />
        <div className="grid md:grid-cols-2 gap-6 mt-10">
          {soldListings.map((home) => (
            <div
              key={home.ref}
              className="flex gap-4 rounded-sm overflow-hidden"
              style={{ background: theme.cream }}
            >
              <div
                className="w-32 shrink-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${home.img})` }}
              />
              <div className="p-4 flex-1">
                <div className="flex justify-between">
                  <h3 className="font-display" style={{ color: theme.forest }}>
                    {home.title}
                  </h3>
                  <span
                    className="text-xs font-mono px-2 py-1 rounded-sm h-fit"
                    style={{ background: theme.rust, color: theme.sand }}
                  >
                    SOLD
                  </span>
                </div>
                <p className="text-sm opacity-70 mb-1">{home.location}</p>
                <p className="text-sm opacity-70 mb-2">Closed {home.closedDate}</p>
                <p className="font-medium" style={{ color: theme.brass }}>
                  {home.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- ABOUT / PROFILE ---------- */
function About() {
  const credentials = [
    "PRC-licensed Real Estate Broker",
    "15 years serving Bataan Province",
    "200+ transactions closed",
    "Member, Philippine Association of Real Estate Boards",
  ];
  return (
    <section id="about" className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 font-body">
      <div
        className="w-full h-96 rounded-sm bg-cover bg-center order-2 md:order-1"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&q=80')",
        }}
      />
      <div className="order-1 md:order-2">
        <SectionHeading eyebrow="About your agent" title="Elena Marasigan" />
        <p className="mt-6 mb-6 leading-relaxed">
          Born and raised in Mariveles, Elena has spent the last 15 years
          helping local families buy their first homes and helping owners
          sell without the usual headaches — she handles the paperwork,
          the negotiations, and the follow-through personally.
        </p>
        <ul className="space-y-3">
          {credentials.map((item) => (
            <li key={item} className="flex items-center gap-2 text-sm">
              <CheckCircle2 size={16} style={{ color: theme.brass }} />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- TESTIMONIALS ----------
   This is the section to study SECOND, once Listings makes sense.
   It introduces useState: a variable that "remembers" which
   testimonial is showing, and re-renders the page when you click
   next/prev. In VB you might have set a form-level variable and
   called a Repaint sub — useState does both of those for you. */
function Testimonials() {
  const [index, setIndex] = useState(0); // starts showing testimonial #0

  const next = () => setIndex((i) => (i + 1) % testimonials.length);
  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);

  const current = testimonials[index];

  return (
    <section
      id="testimonials"
      className="py-16 font-body"
      style={{ background: theme.cream }}
    >
      <div className="max-w-3xl mx-auto px-6 text-center">
        <SectionHeading eyebrow="Client feedback" title="Testimonials" center />
        <div className="mt-10">
          <div className="flex justify-center mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={16} fill={theme.brass} stroke={theme.brass} />
            ))}
          </div>
          <p className="font-display text-2xl leading-snug mb-6" style={{ color: theme.forest }}>
            "{current.quote}"
          </p>
          <p className="text-sm opacity-70 mb-8">
            {current.name} — {current.role}
          </p>
          <div className="flex justify-center gap-4">
            <button
              onClick={prev}
              aria-label="Previous testimonial"
              className="p-2 rounded-full border"
              style={{ borderColor: theme.forest }}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={next}
              aria-label="Next testimonial"
              className="p-2 rounded-full border"
              style={{ borderColor: theme.forest }}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- UPDATES / ANNOUNCEMENTS ---------- */
function Updates() {
  return (
    <section id="updates" className="max-w-6xl mx-auto px-6 py-16 font-body">
      <SectionHeading eyebrow="From Elena" title="Announcements & Updates" />
      <div className="grid md:grid-cols-3 gap-6 mt-10">
        {updates.map((post) => (
          <div key={post.title} className="p-5 rounded-sm" style={{ background: theme.cream }}>
            <p className="text-xs font-mono opacity-60 flex items-center gap-1 mb-3">
              <Calendar size={13} /> {post.date}
            </p>
            <h3 className="font-display text-lg mb-2" style={{ color: theme.forest }}>
              {post.title}
            </h3>
            <p className="text-sm opacity-80">{post.excerpt}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- CONTACT ----------
   Controlled form: each input's value lives in React state (`form`)
   instead of just sitting in the DOM. This is the standard React
   pattern — it feels like more setup than a plain HTML form, but it's
   what lets you validate, disable, or transform input as it's typed. */
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real site this would call an API route or a form service
    // (Formspree, Resend, etc). Here we just simulate success.
    setSubmitted(true);
  };

  return (
    <section id="contact" style={{ background: theme.forest }} className="py-16 font-body">
      <div className="max-w-3xl mx-auto px-6">
        <SectionHeading eyebrow="Let's talk" title="Contact" light center />
        <div className="mt-10 grid md:grid-cols-2 gap-10">
          <div style={{ color: theme.sand }} className="space-y-4">
            <p className="flex items-center gap-2">
              <Phone size={16} /> +63 917 000 0000
            </p>
            <p className="flex items-center gap-2">
              <Mail size={16} /> elena@example.com
            </p>
            <p className="flex items-center gap-2">
              <MapPin size={16} /> Mariveles, Bataan, Philippines
            </p>
            <div className="flex gap-4 pt-2">
              <Share2 size={20} />
            </div>
          </div>

          {submitted ? (
            <div
              className="p-5 rounded-sm flex items-center gap-2"
              style={{ background: theme.cream, color: theme.forest }}
            >
              <CheckCircle2 size={18} />
              Thanks — Elena will get back to you within a day.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                required
                className="w-full p-3 rounded-sm text-sm"
              />
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Your email"
                required
                className="w-full p-3 rounded-sm text-sm"
              />
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="What are you looking for?"
                required
                rows={4}
                className="w-full p-3 rounded-sm text-sm"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-sm font-medium"
                style={{ background: theme.brass, color: theme.forest }}
              >
                Send message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------- FOOTER ----------
   Real estate sites in most jurisdictions are legally required to
   show broker license info and a fair housing statement — small
   detail, but it's the kind of thing that makes a freelance client
   trust you know the industry. */
function Footer() {
  return (
    <footer style={{ background: theme.forest, color: theme.sand }} className="py-8 font-body">
      <div className="max-w-6xl mx-auto px-6 text-xs opacity-70 space-y-2">
        <p>© 2026 Elena Marasigan Realty. PRC License No. 000000.</p>
        <p>Equal Housing Opportunity. All listings subject to prior sale or withdrawal.</p>
      </div>
    </footer>
  );
}

/* ---------- SHARED HEADING ---------- */
function SectionHeading({ eyebrow, title, light, center }) {
  return (
    <div className={center ? "text-center" : ""}>
      <p
        className="uppercase tracking-widest text-xs mb-2"
        style={{ color: theme.brass }}
      >
        {eyebrow}
      </p>
      <h2
        className="font-display text-3xl"
        style={{ color: light ? theme.sand : theme.forest }}
      >
        {title}
      </h2>
    </div>
  );
}
