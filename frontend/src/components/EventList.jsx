export default function EventList({ events, onDelete }) {
  if (events.length === 0) return <p>No events found.</p>;

  return (
    <div className="grid">
      {events.map((ev) => (
        <div className="card" key={ev._id}>
          <h3>{ev.title}</h3>
          <p>{ev.description}</p>
          <p>{ev.category} | {ev.venue}</p>
          <p>{new Date(ev.eventDate).toLocaleDateString("en-IN")} | Max: {ev.maxParticipants}</p>
          <button onClick={() => onDelete(ev._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
