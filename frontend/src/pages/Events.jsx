import { useEffect, useState } from "react";
import EventForm from "../components/EventForm.jsx";
import EventList from "../components/EventList.jsx";
import { getEvents, addEvent, deleteEvent } from "../services/event.service.js";

export default function Events() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  const load = () => getEvents().then(setEvents).catch((err) => setMessage(err.message));

  useEffect(() => { load(); }, []);

  const handleAdd = async (event) => {
    try {
      await addEvent(event);
      setMessage("Event added");
      load();
      return true;
    } catch (err) {
      setMessage(err.message);
      return false;
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this event?")) return;
    try {
      await deleteEvent(id);
      setMessage("Event deleted");
      load();
    } catch (err) {
      setMessage(err.message);
    }
  };

  const filtered = events.filter((ev) =>
    ev.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <h2>Manage Events</h2>
      {message && <p className="msg">{message}</p>}
      <EventForm onAdd={handleAdd} />
      <input placeholder="Search by title" value={search} onChange={(e) => setSearch(e.target.value)} />
      <EventList events={filtered} onDelete={handleDelete} />
    </>
  );
}
