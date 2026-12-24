import { useState } from "react";

const empty = {
  title: "", description: "", category: "Workshop",
  venue: "", eventDate: "", maxParticipants: "",
};

export default function EventForm({ onAdd }) {
  const [form, setForm] = useState(empty);

  // one handler for all inputs: the input's name picks the field
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault(); // stop page reload
    const ok = await onAdd({ ...form, maxParticipants: Number(form.maxParticipants) });
    if (ok) setForm(empty);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Add Event</h3>
      <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
      <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} required />
      <select name="category" value={form.category} onChange={handleChange}>
        {["Workshop", "Seminar", "Hackathon", "Competition"].map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>
      <input name="venue" placeholder="Venue" value={form.venue} onChange={handleChange} required />
      <input type="date" name="eventDate" value={form.eventDate} onChange={handleChange} required />
      <input type="number" min="1" name="maxParticipants" placeholder="Max participants" value={form.maxParticipants} onChange={handleChange} required />
      <button type="submit">Add Event</button>
    </form>
  );
}
