import { useEffect, useState } from "react";
import "../styles/reportsControl.css";

export default function ReportsControl() {
  const [reportes, setReportes] = useState([]);
  const [token, setToken] = useState(null);
  const [accionesPendientes, setAccionesPendientes] = useState({});
  const [modalBanComentarioId, setModalBanComentarioId] = useState(null);
  const [pagina, setPagina] = useState(1);
  const [ultimaPagina, setUltimaPagina] = useState(1);

  useEffect(() => {
    const storedToken = sessionStorage.getItem("token");
    setToken(storedToken);

    if (storedToken) {
      fetch(
        `https://alejandramm25.iesmontenaranco.com:8000/api/admin/comentarios-reportados?page=${pagina}`,
        {
          headers: { Authorization: `Bearer ${storedToken}` },
        }
      )
        .then((res) => res.json())
        .then((data) => {
          setReportes(data.data);
          setUltimaPagina(data.last_page);
        })
        .catch((err) => console.error("Error cargando reportes", err));
    }
  }, [pagina]);

  const toggleAccion = (comentarioId, tipo) => {
    setAccionesPendientes((prev) => {
      const actual = prev[comentarioId] || {};
      return {
        ...prev,
        [comentarioId]: {
          ...actual,
          [tipo]: !actual[tipo],
        },
      };
    });
  };

  const toggleBanReportador = (comentarioId, userId) => {
    setAccionesPendientes((prev) => {
      const actual = prev[comentarioId] || {};
      const actuales = actual.banReportadores || [];
      const yaMarcado = actuales.includes(userId);
      const nuevos = yaMarcado
        ? actuales.filter((id) => id !== userId)
        : [...actuales, userId];

      return {
        ...prev,
        [comentarioId]: {
          ...actual,
          banReportadores: nuevos,
        },
      };
    });
  };

  const handleFinalizar = async (comentarioId, userId) => {
    const acciones = accionesPendientes[comentarioId] || {};

    try {
      if (acciones.inhabilitar) {
        await fetch(
          `https://alejandramm25.iesmontenaranco.com:8000/api/admin/comentarios-inhabilitar/${comentarioId}`,
          {
            method: "POST",
            headers: { Authorization: `Bearer ${token}` },
          }
        );
      }

      // Banear al autor del comentario si está marcado
      if (acciones.banInterpelado) {
        await fetch(
          `https://alejandramm25.iesmontenaranco.com:8000/api/admin/usuarios/${userId}/banear`,
          {
            method: "POST",
            headers: { Authorization: `Bearer ${token}` },
          }
        );
      }

      // Banear a los reportadores si hay alguno seleccionado
      if (acciones.banReportadores?.length > 0) {
        for (const id of acciones.banReportadores) {
          await fetch(`https://alejandramm25.iesmontenaranco.com:8000/api/admin/usuarios/${id}/banear`, {
            method: "POST",
            headers: { Authorization: `Bearer ${token}` },
          });
        }
      }

      await fetch(
        `https://alejandramm25.iesmontenaranco.com:8000/api/admin/comentarios-finalizar/${comentarioId}`,
        {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      // Actualiza estado
      setReportes((prev) => prev.filter((c) => c.id !== comentarioId));
      setAccionesPendientes((prev) => {
        const nuevo = { ...prev };
        delete nuevo[comentarioId];
        return nuevo;
      });
    } catch (err) {
      console.error("Error aplicando acciones del Consejo", err);
    }
  };

  return (
    <section className="users-control">
      <h1 className="council-title">Fairy Council Panel</h1>
      <p className="council-help-msg">
        💬 You can delete the comment, ban the user, or just mark the comment as
        reviewed.
        <br />
        These actions are not exclusive — feel free to take one or more as
        needed.
        <br />
        However, once marked as reviewed, the case will be sealed by the Pixie
        Council and removed from this panel.
      </p>

      {reportes.length === 0 ? (
        <p className="council-msg">There are no comments pending review. ✨</p>
      ) : (
        <ul className="council-list">
          {reportes.map((c) => (
            <li key={c.id} className="council-item">
              <div className="council-comment">
                <img
                  src={`/profile/${c.user.avatar}.png`}
                  alt="avatar"
                  className="council-avatar"
                />
                <div>
                  Interpelado <strong>{c.user.nick}</strong> •{" "}
                  {new Date(c.fecha).toLocaleString("es-ES")}
                  <p className="council-text">
                    <strong>Comentario:</strong> {c.texto}
                  </p>
                  <p className="council-reportes">
                    🛑 {c.razones.length} reporte
                    {c.razones.length !== 1 ? "s" : ""}
                  </p>
                  <ul className="council-razones">
                    {c.razones.map((r, i) => (
                      <li key={i}>
                        Interpelador <strong>{r.nick}</strong>: "{r.razon}"
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="council-actions">
                <button
                  className={`delete-btn ${
                    accionesPendientes[c.id]?.inhabilitar ? "active" : ""
                  }`}
                  onClick={() => toggleAccion(c.id, "inhabilitar")}
                >
                  🗑️ Disable Comment
                </button>
                <button
                  className={`ban-btn ${
                    accionesPendientes[c.id]?.banInterpelado ||
                    accionesPendientes[c.id]?.banReportadores?.length > 0
                      ? "active"
                      : ""
                  }`}
                  onClick={() => setModalBanComentarioId(c.id)}
                >
                  🚫 Ban
                </button>
                <button
                  className="finalizar-btn"
                  onClick={() => handleFinalizar(c.id, c.user.id)}
                >
                  🔒 Resolve & Close
                </button>
                {modalBanComentarioId === c.id && (
                  <div className="ban-modal">
                    <div className="ban-modal-content">
                      <h4>🔮 Choose who to ban</h4>

                      <label>
                        <input
                          type="checkbox"
                          checked={
                            accionesPendientes[c.id]?.banInterpelado || false
                          }
                          onChange={() => toggleAccion(c.id, "banInterpelado")}
                        />
                        Ban the comment’s author: <strong>{c.user.nick}</strong>
                      </label>

                      <p>Ban any false accusers?</p>
                      {c.razones.map((r, i) => (
                        <label key={i}>
                          <input
                            type="checkbox"
                            checked={
                              accionesPendientes[
                                c.id
                              ]?.banReportadores?.includes(r.user_id) || false
                            }
                            onChange={() =>
                              toggleBanReportador(c.id, r.user_id)
                            }
                          />
                          Ban reporter: <strong>{r.nick}</strong>
                        </label>
                      ))}

                      <div className="modal-actions">
                        <button
                          onClick={() => setModalBanComentarioId(null)}
                          className="confirm-btn"
                        >
                          ✅ Confirm
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              {(accionesPendientes[c.id]?.inhabilitar ||
                accionesPendientes[c.id]?.banInterpelado ||
                accionesPendientes[c.id]?.banReportadores?.length > 0) && (
                <p className="council-pending-msg">
                  🧙 The Council plans to{" "}
                  {accionesPendientes[c.id]?.banInterpelado &&
                    "cast the comment’s author out of the realm"}
                  {accionesPendientes[c.id]?.banInterpelado &&
                    accionesPendientes[c.id]?.banReportadores?.length > 0 &&
                    " and "}
                  {accionesPendientes[c.id]?.banReportadores?.length > 0 &&
                    "punish false accusers"}
                  {accionesPendientes[c.id]?.inhabilitar &&
                    (accionesPendientes[c.id]?.banInterpelado ||
                      accionesPendientes[c.id]?.banReportadores?.length > 0) &&
                    ", and "}
                  {accionesPendientes[c.id]?.inhabilitar &&
                    "silence the forbidden words"}
                  .
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
      <div className="pixie-pagination">
        <button
          className="pagination-btn"
          disabled={pagina === 1}
          onClick={() => setPagina(pagina - 1)}
        >
          ◀
        </button>

        {Array.from({ length: ultimaPagina }, (_, i) => i + 1).map((num) => (
          <button
            key={num}
            className={`pagination-btn ${pagina === num ? "active" : ""}`}
            onClick={() => setPagina(num)}
          >
            {num}
          </button>
        ))}

        <button
          className="pagination-btn"
          disabled={pagina === ultimaPagina}
          onClick={() => setPagina(pagina + 1)}
        >
          ▶
        </button>
      </div>
    </section>
  );
}
