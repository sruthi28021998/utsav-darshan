import { useState } from "react";
import { Link } from "react-router-dom";
import { assetUrl } from "../api";

export default function EventCard({ ev }) {
  const [broken, setBroken] = useState(false);
  const now = new Date();
  const s = new Date(ev.startDate), e = new Date(ev.endDate);
  e.setHours(23, 59, 59, 999);
  const cancelled = ev.status === "cancelled";
  const badge = cancelled ? "Cancelled" : now >= s && now <= e ? "Ongoing" : s > now ? "Upcoming" : "Past";
  return (
    <Link to={`/event/${ev._id}`} className="bg-white rounded-lg shadow hover:shadow-md overflow-hidden block">
      {ev.poster && !broken ? (
        <img src={assetUrl(ev.poster)} alt={ev.name} loading="lazy" onError={() => setBroken(true)} className="h-36 w-full object-cover" />
      ) : (
        <div className="h-36 w-full bg-linear-to-br from-orange-400 to-amber-300 flex items-center justify-center text-5xl">🪔</div>
      )}
      <div className="p-3">
        <span className="text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded">{ev.category}</span>
        <span className={`text-xs ml-2 ${cancelled ? "text-red-600" : "text-green-700"}`}>{badge}</span>
        <h3 className={`font-semibold mt-1 ${cancelled ? "line-through text-gray-500" : ""}`}>{ev.name}</h3>
        <p className="text-sm text-gray-600">{ev.city} • {ev.location}</p>
        <p className="text-xs text-gray-500">{s.toDateString()} – {e.toDateString()}</p>
      </div>
    </Link>
  );
}