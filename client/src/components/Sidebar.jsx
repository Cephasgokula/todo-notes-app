import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const activeClass = "bg-blue-100 text-blue-700 font-medium";

  return (
    <aside className="w-64 bg-white shadow-lg p-4">
      <h2 className="text-xl font-semibold mb-6">📝 ToDo Notes</h2>
      <nav className="flex flex-col gap-2">
        <NavLink
          to="/dashboard/todos"
          className={({ isActive }) =>
            `p-2 rounded hover:bg-blue-50 ${isActive ? activeClass : ""}`
          }
        >
          ✅ Todos
        </NavLink>
        <NavLink
          to="/dashboard/notes"
          className={({ isActive }) =>
            `p-2 rounded hover:bg-blue-50 ${isActive ? activeClass : ""}`
          }
        >
          🗒️ Notes
        </NavLink>
      </nav>
    </aside>
  );
}
