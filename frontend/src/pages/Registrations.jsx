import { useEffect, useState } from "react";
import RegistrationForm from "../components/RegistrationForm.jsx";
import { getEvents } from "../services/event.service.js";
import { getRegistrations, addRegistration } from "../services/registration.service.js";

export default function Registrations() {
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [message, setMessage] = useState("");

  const load = () =>
    getRegistrations().then(setRegistrations).catch((err) => setMessage(err.message));

  useEffect(() => {
    getEvents().then(setEvents).catch((err) => setMessage(err.message));
    load();
  }, []);

  const handleRegister = async (data) => {
    try {
      await addRegistration(data);
      setMessage("Student registered");
      load();
      return true;
    } catch (err) {
      setMessage(err.message);
      return false;
    }
  };

  return (
    <>
      <h2>Student Registration</h2>
      {message && <p className="msg">{message}</p>}
      <RegistrationForm events={events} onRegister={handleRegister} />

      <h2>Registered Students</h2>
      <table>
        <thead>
          <tr><th>Name</th><th>Roll No</th><th>Email</th><th>Department</th><th>Event</th><th>Venue</th><th>Date</th></tr>
        </thead>
        <tbody>
          {registrations.map((r) => (
            <tr key={r._id}>
              <td>{r.studentName}</td>
              <td>{r.rollNumber}</td>
              <td>{r.email}</td>
              <td>{r.department}</td>
              <td>{r.eventId?.title}</td>
              <td>{r.eventId?.venue}</td>
              <td>{r.eventId && new Date(r.eventId.eventDate).toLocaleDateString("en-IN")}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
