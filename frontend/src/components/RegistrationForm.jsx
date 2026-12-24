import { useState } from "react";

const empty = { studentName: "", rollNumber: "", email: "", department: "", eventId: "" };

export default function RegistrationForm({ events, onRegister }) {
  const [form, setForm] = useState(empty);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await onRegister(form);
    if (ok) setForm(empty);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Register Student</h3>
      <input name="studentName" placeholder="Student name" value={form.studentName} onChange={handleChange} required />
      <input name="rollNumber" placeholder="Roll number" value={form.rollNumber} onChange={handleChange} required />
      <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
      <input name="department" placeholder="Department" value={form.department} onChange={handleChange} required />
      <select name="eventId" value={form.eventId} onChange={handleChange} required>
        <option value="">Select an event</option>
        {events.map((ev) => (
          <option key={ev._id} value={ev._id}>{ev.title}</option>
        ))}
      </select>
      <button type="submit">Register</button>
    </form>
  );
}
