import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Events from "./pages/Events.jsx";
import Registrations from "./pages/Registrations.jsx";

// Put your roll number here: it shows in the footer of every page
const STUDENT = { name: "Devansh", rollNumber: "YOUR_ROLL_NUMBER" };

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/events" element={<Events />} />
          <Route path="/registrations" element={<Registrations />} />
        </Routes>
      </main>
      <footer>
        {STUDENT.name} | Roll No: {STUDENT.rollNumber}
      </footer>
    </>
  );
}
