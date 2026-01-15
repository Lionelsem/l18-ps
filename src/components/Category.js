import { useState } from "react";
import { Outlet, NavLink, useParams } from "react-router-dom";
import { getCategory } from "../api";

export default function Category() {
  const { catId } = useParams();
  const category = getCategory(catId);

  const [query, setQuery] = useState("");

  const filteredSessions = category.sessions.filter((s) => {
    const q = query.toLowerCase();
    return (
      s.name.toLowerCase().includes(q) ||
      s.desc.toLowerCase().includes(q)
    );
  });

  return (
    <div>
      <h2>{category.name}</h2>

      <input
        type="text"
        placeholder="Search courses..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <ul>
        {filteredSessions.map((s) => (
          <li key={s.id}>
            <NavLink to={s.id}>{s.name}</NavLink>
          </li>
        ))}
      </ul>

      <Outlet />
    </div>
  );
}
