import { useParams, Link } from "react-router-dom";
import { MapPin, BedDouble, Bath, Ruler, ArrowLeft } from "lucide-react";
import { theme, listings } from "./data.js";

export default function ListingDetail() {
  const { ref } = useParams(); // reads ":ref" from the current URL
  const home = listings.find((l) => l.ref === ref);

  if (!home) {
    return (
      <div className="p-10 font-body">
        <p>Listing not found.</p>
        <Link to="/" className="underline">Back to homepage</Link>
      </div>
    );
  }

  return (
    <div style={{ background: theme.sand, color: theme.ink }} className="min-h-screen font-body">
      <div className="max-w-4xl mx-auto px-6 py-10">
        <Link to="/" className="flex items-center gap-2 text-sm mb-6" style={{ color: theme.forest }}>
          <ArrowLeft size={16} /> Back to all listings
        </Link>

        <div
          className="h-96 rounded-sm bg-cover bg-center mb-6"
          style={{ backgroundImage: `url(${home.img})` }}
        />

        <div className="flex justify-between items-start mb-2">
          <h1 className="font-display text-3xl" style={{ color: theme.forest }}>
            {home.title}
          </h1>
          <span className="font-mono text-xs opacity-60">{home.ref}</span>
        </div>

        <p className="flex items-center gap-1 mb-4 opacity-70">
          <MapPin size={14} /> {home.location}
        </p>

        <p className="font-display text-2xl mb-6" style={{ color: theme.brass }}>
          {home.price}
        </p>

        <div className="flex gap-6 mb-8 text-sm">
          <span className="flex items-center gap-1"><BedDouble size={16} /> {home.beds} Bedrooms</span>
          <span className="flex items-center gap-1"><Bath size={16} /> {home.baths} Baths</span>
          <span className="flex items-center gap-1"><Ruler size={16} /> {home.sqm} sqm</span>
        </div>

        <p className="leading-relaxed mb-10">{home.description}</p>

        <a
          href="#"
          className="inline-block px-6 py-3 rounded-sm font-medium"
          style={{ background: theme.brass, color: theme.forest }}
        >
          Inquire about this property
        </a>
      </div>
    </div>
  );
}