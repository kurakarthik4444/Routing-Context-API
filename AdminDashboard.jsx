import React, { useState, useContext, createContext, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { LayoutDashboard, Film, BarChart, Kanban, Sun, Moon } from "lucide-react";

/* ================= CONTEXT API ================= */
const ThemeContext = createContext();

const ThemeProvider = ({ children }) => {
  const [dark, setDark] = useState(false);
  return (
    <ThemeContext.Provider value={{ dark, setDark }}>
      <div className={dark ? "dark" : ""}>{children}</div>
    </ThemeContext.Provider>
  );
};

const useTheme = () => useContext(ThemeContext);

/* ================= SIDEBAR ================= */
const Sidebar = () => (
  <div className="w-56 bg-white dark:bg-gray-800 p-4">
    <h2 className="text-xl font-bold text-blue-500 mb-6">Admin</h2>
    <nav className="space-y-4">
      <Link to="/" className="flex gap-2"><LayoutDashboard />Dashboard</Link>
      <Link to="/movies" className="flex gap-2"><Film />Movies</Link>
      <Link to="/analytics" className="flex gap-2"><BarChart />Analytics</Link>
      <Link to="/kanban" className="flex gap-2"><Kanban />Kanban</Link>
    </nav>
  </div>
);

/* ================= TOPBAR ================= */
const Topbar = () => {
  const { dark, setDark } = useTheme();
  return (
    <div className="flex justify-between p-4 bg-white dark:bg-gray-800">
      <h1 className="font-semibold">Movie Booking Dashboard</h1>
      <button onClick={() => setDark(!dark)}>
        {dark ? <Sun /> : <Moon />}
      </button>
    </div>
  );
};

/* ================= DASHBOARD ================= */
const Dashboard = () => {
  const cards = [
    { label: "Users", value: "1200" },
    { label: "Tickets Sold", value: "8450" },
    { label: "Revenue", value: "₹5.2L" },
  ];

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
      {cards.map((c) => (
        <div key={c.label} className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <p className="text-gray-500">{c.label}</p>
          <h2 className="text-2xl font-bold">{c.value}</h2>
        </div>
      ))}
    </div>
  );
};

/* ================= MOVIES TABLE ================= */
const Movies = () => {
  const [movies, setMovies] = useState([
    { id: 1, name: "Inception", seats: 120 },
    { id: 2, name: "Interstellar", seats: 90 },
  ]);

  return (
    <div className="p-6">
      <h2 className="text-xl mb-4">Movies (CRUD Demo)</h2>
      <table className="w-full bg-white dark:bg-gray-800">
        <thead>
          <tr className="border-b">
            <th>Name</th>
            <th>Seats</th>
          </tr>
        </thead>
        <tbody>
          {movies.map((m) => (
            <tr key={m.id} className="border-b text-center">
              <td>{m.name}</td>
              <td>{m.seats}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

/* ================= ANALYTICS ================= */
const Analytics = () => (
  <div className="p-6">
    <h2 className="text-xl mb-2">Analytics</h2>
    <p className="text-gray-500">
      Ticket Sales, Revenue Trends (Charts Placeholder)
    </p>
  </div>
);

/* ================= KANBAN ================= */
const KanbanBoard = () => {
  const columns = {
    Todo: ["Setup Screens"],
    Doing: ["API Integration"],
    Done: ["UI Design"],
  };

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
      {Object.entries(columns).map(([col, tasks]) => (
        <div key={col} className="bg-white dark:bg-gray-800 p-4 rounded">
          <h3 className="font-bold mb-2">{col}</h3>
          {tasks.map((t, i) => (
            <div key={i} className="p-2 bg-gray-100 dark:bg-gray-700 rounded mb-2">
              {t}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

/* ================= MAIN APP ================= */
export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="flex h-screen bg-gray-100 dark:bg-gray-900 text-black dark:text-white">
          <Sidebar />
          <div className="flex-1">
            <Topbar />
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/movies" element={<Movies />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/kanban" element={<KanbanBoard />} />
            </Routes>
          </div>
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}
