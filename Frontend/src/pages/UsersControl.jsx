import { useEffect, useState } from "react";
import "../styles/usersControl.css";

export default function UsersControl() {
  const [usuarios, setUsuarios] = useState([]);
  const [token, setToken] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const [paginaActual, setPaginaActual] = useState(1);
  const [ultimaPagina, setUltimaPagina] = useState(1);

  useEffect(() => {
    const storedToken = sessionStorage.getItem("token");
    setToken(storedToken);

    if (storedToken) {
      fetch(
        `https://alejandramm25.iesmontenaranco.com:8000/api/admin/usuarios?page=${paginaActual}&search=${encodeURIComponent(
          searchTerm
        )}`,
        {
          headers: { Authorization: `Bearer ${storedToken}` },
        }
      )
        .then((res) => res.json())
        .then((data) => {
          setUsuarios(data.data);
          setUltimaPagina(data.last_page);
        })
        .catch((err) => console.error("Error cargando usuarios", err));
    }
  }, [paginaActual, searchTerm]);

  const toggleBan = async (userId, actualmenteBaneado) => {
    const endpoint = actualmenteBaneado ? `desbanear` : `banear`;

    try {
      await fetch(
        `https://alejandramm25.iesmontenaranco.com:8000/api/admin/usuarios/${userId}/${endpoint}`,
        {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setUsuarios((prev) =>
        prev.map((u) =>
          u.id === userId ? { ...u, ban: actualmenteBaneado ? 0 : 1 } : u
        )
      );
    } catch (err) {
      console.error("Error al banear/desbanear usuario", err);
    }
  };

  return (
    <section className="users-control">
      <h1 className="council-title">Pixie User Registry</h1>
      <p className="council-help-msg">
        ✨ The Pixie Council may grant or revoke access to the enchanted realm.
        <br />
        Here you can ban or unban any user with a single wave of your wand.
      </p>
      <input
        type="text"
        className="user-search-input"
        placeholder="🔍 Search by Pixie Nick..."
        value={searchTerm}
        onChange={(e) => {
          setSearchTerm(e.target.value);
          setPaginaActual(1); 
        }}
      />

      {usuarios.length === 0 ? (
        <p className="council-msg">
          No users found in the enchanted registry. 🧚‍♂️
        </p>
      ) : (
        <ul className="council-list">
          {usuarios
            .filter((u) =>
              u.nick.toLowerCase().includes(searchTerm.toLowerCase())
            )
            .map((u) => (
              <li key={u.id} className="council-item">
                <div className="council-comment">
                  <img
                    src={`/profile/${u.avatar}.png`}
                    alt="avatar"
                    className="council-avatar"
                  />
                  <div>
                    <strong>{u.nick}</strong> ({u.email})
                    <p>
                      Status:{" "}
                      {u.ban ? "❌ Banned from the realm" : "✅ Allowed entry"}
                    </p>
                  </div>
                </div>
                <div className="council-actions">
                  <button
                    className={u.ban ? "unban-btn" : "ban-btn"}
                    onClick={() => toggleBan(u.id, u.ban)}
                  >
                    {u.ban ? "🔓 Unban User" : "🚫 Ban User"}
                  </button>
                </div>
              </li>
            ))}
        </ul>
      )}
      <div className="pixie-pagination">
        <button
          className="pagination-btn"
          onClick={() => setPaginaActual((prev) => Math.max(1, prev - 1))}
          disabled={paginaActual === 1}
        >
          ◀
        </button>

        {Array.from({ length: ultimaPagina }, (_, i) => i + 1).map((num) => (
          <button
            key={num}
            className={`pagination-btn ${paginaActual === num ? "active" : ""}`}
            onClick={() => setPaginaActual(num)}
          >
            {num}
          </button>
        ))}

        <button
          className="pagination-btn"
          onClick={() =>
            setPaginaActual((prev) => Math.min(ultimaPagina, prev + 1))
          }
          disabled={paginaActual === ultimaPagina}
        >
          ▶
        </button>
      </div>
    </section>
  );
}
