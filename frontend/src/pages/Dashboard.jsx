import { useEffect, useState } from "react";
import { getEvents } from "../services/event.service.js";
import { getRegistrations } from "../services/registration.service.js";

export default function Dashboard() {
  const [totals, setTotals] = useState({ events: 0, registrations: 0 });
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([getEvents(), getRegistrations()])
      .then(([events, regs]) => setTotals({ events: events.length, registrations: regs.length }))
      .catch((err) => setError(err.message));
  }, []); // [] = run once when the page opens

  return (
    <>
      <h2>Dashboard</h2>
      {error && <p className="msg">{error}</p>}
      <div className="grid">
        <div className="card"><h3>Total Events</h3><p className="big">{totals.events}</p></div>
        <div className="card"><h3>Total Registrations</h3><p className="big">{totals.registrations}</p></div>
      </div>
    </>
  );
}
