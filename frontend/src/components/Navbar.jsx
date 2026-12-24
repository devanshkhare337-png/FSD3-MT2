import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav>
      <strong>Campus Events</strong>
      <NavLink to="/" end>Dashboard</NavLink>
      <NavLink to="/events">Manage Events</NavLink>
      <NavLink to="/registrations">Registrations</NavLink>
    </nav>
  );
}
