import { useState } from "react";
import { Outlet, NavLink } from "react-router-dom";
import { getCategories } from "../api";

export default function Categories() {
  const [query, setQuery] = useState("");
  const categories = getCategories(); // [{ name, id }]

  const filtered = categories.filter((cat) =>
    cat.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Diplomas</h1>

      <input
        type="text"
        placeholder="Search diplomas..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <nav>
        {filtered.map((cat) => (
          <NavLink key={cat.id} to={cat.id}>
            {cat.name}
          </NavLink>
        ))}
      </nav>

      <Outlet />
    </div>
  );
}
