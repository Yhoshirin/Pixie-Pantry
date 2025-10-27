import { useEffect, useState } from "react";
import { useParams, useNavigate, data } from "react-router-dom";
import PixieReportModal from "../components/PixieReportModal";
import "../styles/recipeDetail.css";

export default function RecipeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [receta, setReceta] = useState(null);
  const [token, setToken] = useState(null);
  const [userId, setUserId] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);

  const [pantry, setPantry] = useState([]);
  const [iaSuggestion, setIaSuggestion] = useState("");
  const [showSuggestion, setShowSuggestion] = useState(false);
  const [loadingIa, setLoadingIa] = useState(false);

  const [comentarios, setComentarios] = useState([]);
  const [nuevoComentario, setNuevoComentario] = useState("");
  const [comentarioAReportar, setComentarioAReportar] = useState(null);
  const [comentarioInvalido, setComentarioInvalido] = useState("");
  const [mostrarModal, setMostrarModal] = useState(false);
  const [mensajePixie, setMensajePixie] = useState("");
  const [razonReporte, setRazonReporte] = useState("");

  const [mostrarModalEliminar, setMostrarModalEliminar] = useState(false);

  const [isAdmin, setIsAdmin] = useState(false);

  const [mensajeEliminacion, setMensajeEliminacion] = useState("");

  //carga y pillo user y token si lo hay
  useEffect(() => {
    const storedToken = sessionStorage.getItem("token");
    const storedUser = sessionStorage.getItem("user");

    setToken(storedToken);

    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUserId(parsedUser.id);
        setIsAdmin(parsedUser.isAdmin);
      } catch (error) {
        console.error("Error parsing user from sessionStorage:", error);
      }
    }
  }, []);

  useEffect(() => {
    fetch(`https://alejandramm25.iesmontenaranco.com:8000/api/recetas/${id}`)
      .then((res) => res.json())
      .then((data) => setReceta(data))
      .catch((err) => console.error(err));

    if (token) {
      fetch(`https://alejandramm25.iesmontenaranco.com:8000/api/favoritos/check?receta_id=${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
        .then((res) => res.json())
        .then((data) => setIsFavorite(data.isFavorite));
    }
  }, [token]);

  useEffect(() => {
    const pantryId = sessionStorage.getItem("activePantryId");
    if (token && pantryId) {
      fetch(`https://alejandramm25.iesmontenaranco.com:8000/api/despensas/${pantryId}/ingredientes`, {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((res) => res.json())
        .then((data) => setPantry(data.map((i) => i.nombre)))
        .catch(() => {});
    }
  }, [token]);

  //cargar comentarios
  useEffect(() => {
    fetch(`https://alejandramm25.iesmontenaranco.com:8000/api/receta/${id}/comentarios`)
      .then((res) => {
        if (!res.ok) return [];
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data)) {
          setComentarios(data);
        } else {
          setComentarios([]);
        }
      })
      .catch(() => setComentarios([]));
  }, [id]);

  const handleFavorite = () => {
    if (!token) {
      navigate("/login");
      return;
    }

    const url = isFavorite
      ? `https://alejandramm25.iesmontenaranco.com:8000/api/favoritos/${receta.id}`
      : `https://alejandramm25.iesmontenaranco.com:8000/api/favoritos`;
    const method = isFavorite ? "DELETE" : "POST";

    fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ receta_id: receta.id }),
    })
      .then((res) => res.json())
      .then(() => setIsFavorite(!isFavorite));
  };

  if (!receta) return <p>Cargando receta...</p>;

  const getIaSuggestion = () => {
    setShowSuggestion(true);
    setLoadingIa(true);
    const activePantryId = sessionStorage.getItem("activePantryId");

    fetch(
      `https://alejandramm25.iesmontenaranco.com:8000/api/despensas/${activePantryId}/ingredientes`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )
      .then((res) => res.json())
      .then((ingredientes) => {
        return fetch("https://alejandramm25.iesmontenaranco.com:8000/api/ia-sugerencias", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            pantry: ingredientes.map((i) => i.nombre),
            receta: {
              nombre: receta.nombre,
              descripcion: receta.descripcion,
              ingredientes: receta.ingredientes.map((i) => i.nombre),
            },
          }),
        });
      })
      .then((res) => res.json())
      .then((data) => {
        setIaSuggestion(data.sugerencia);
        setLoadingIa(false);
      })
      .catch(() =>
        setIaSuggestion("Las pixies están ocupadas. Inténtalo más tarde. 🧚‍♀️")
      );
  };

  const handleSubmitComentario = async (e) => {
    e.preventDefault();

    const textoLimpio = nuevoComentario.trim();
    if (!textoLimpio) return;

    const token = sessionStorage.getItem("token");

    // Paso 1: validación IA
    const iaResponse = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: "gpt-3.5-turbo",
          messages: [
            {
              role: "system",
              content:
                "Eres una moderadora de comentarios mágica, una pixie chief. Tu trabajo es revisar si un comentario es ofensivo o inapropiado para una comunidad encantada y amistosa.",
            },
            {
              role: "user",
              content: `El siguiente comentario va a ser publicado en una app de cocina mágica: "${textoLimpio}". ¿Es ofensivo o inapropiado? Responde solo con "Sí" o "No".`,
            },
          ],
        }),
      }
    );

    const iaData = await iaResponse.json();
    const iaDecision = iaData.choices?.[0]?.message?.content
      .trim()
      .toLowerCase();

    if (iaDecision.includes("sí")) {
      setComentarioInvalido(
        "The Pixie Council has reviewed your words... and finds them too harsh for our enchanted realm. Please try again with warmth and whimsy!"
      );
      setTimeout(() => setComentarioInvalido(""), 10000);
      return;
    }

    // Paso 2: si no es ofensivo, enviarlo al backend
    const res = await fetch(
      `https://alejandramm25.iesmontenaranco.com:8000/api/receta/${id}/comentarios`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ texto: textoLimpio }),
      }
    );

    const data = await res.json();

    if (res.ok) {
      setComentarios((prev) => [...prev, data]);
      setNuevoComentario("");
    } else {
      alert(data.message || "No se pudo enviar el comentario");
    }
  };

  return (
    <>
      <section className="recipe-detail">
        {isAdmin == true && (
          <div className="admin-controls">
            <button
              onClick={() => navigate(`/admin/recetas/${receta.id}/editar`)}
            >
              ✏️ Editar receta
            </button>
            <button onClick={() => setMostrarModalEliminar(true)}>
              🗑️ Eliminar receta
            </button>
            {mostrarModalEliminar && (
              <div className="admin-inline-confirm">
                <div className="admin-modal-box">
                  {mensajeEliminacion ? (
                    <>
                      <h4>🌟 Magical Outcome</h4>
                      <img
                        src="/profile/pixieadmin.png"
                        alt="Pixie with scroll"
                        className="pixie-admin-img"
                      />
                      <p>{mensajeEliminacion}</p>
                    </>
                  ) : (
                    <>
                      <h4>⚠️ Magical Confirmation</h4>
                      <img
                        src="/profile/pixieadmin.png"
                        alt="Admin Pixie Warning"
                        className="pixie-admin-img"
                      />
                      <p>
                        Are you sure you want to remove this recipe from the
                        enchanted grimoire? <br />
                        <em>This action cannot be undone.</em>
                      </p>
                      <div className="pixie-modal-buttons">
                        <button
                          className="confirm-btn"
                          onClick={async () => {
                            const res = await fetch(
                              `https://alejandramm25.iesmontenaranco.com:8000/api/admin/recetas/${receta.id}`,
                              {
                                method: "DELETE",
                                headers: { Authorization: `Bearer ${token}` },
                              }
                            );
                            if (res.ok) {
                              setMensajeEliminacion(
                                "✨ The recipe has been successfully removed from the grimoire. Redirecting... ✨"
                              );
                              setTimeout(() => navigate("/recipes"), 2500);
                            } else {
                              setMensajeEliminacion(
                                "⚠️ Something went wrong. The grimoire resisted the deletion spell."
                              );
                            }
                          }}
                        >
                          ✅ Sí, eliminar
                        </button>
                        <button
                          className="cancel-btn"
                          onClick={() => {
                            setMostrarModalEliminar(false);
                            setMensajeEliminacion("");
                          }}
                        >
                          ❌ Cancelar
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        <h2 className="recipe-title">✦ {receta.nombre} ✦</h2>

        <img
          src={`https://alejandramm25.iesmontenaranco.com:8000/imagenes/recetas/${receta.imagen}`}
          alt={receta.nombre}
          className="recipe-img"
        />

        <div className="info">
          <p>
            <strong>Porciones:</strong> {receta.porciones}
          </p>
          <p>
            <strong>Dificultad:</strong> {"★".repeat(receta.dificultad)}
            {"☆".repeat(5 - receta.dificultad)}
          </p>
          <p className="descripcion">{receta.descripcion}</p>
          <div className="ingredients">
            <h3>Ingredientes</h3>
            <ul>
              {receta.ingredientes.map((ing, i) => (
                <li key={i}>
                  {ing.cantidad} {ing.medida} de {ing.nombre}
                </li>
              ))}
            </ul>
          </div>
          {token && (
            <div className="ia-helper">
              {!sessionStorage.getItem("activePantryId") ? (
                <div className="pixie-warning">
                  Aún no tienes ninguna despensa activa.
                  <br />
                  ¡Crea una y las pixies te ayudarán encantadas con ingredientes
                  mágicos!
                </div>
              ) : (
                <>
                  {!showSuggestion && (
                    <div className="suggestion-trigger">
                      <button
                        className="pixie-suggestion-btn"
                        onClick={() => {
                          if (!iaSuggestion) {
                            getIaSuggestion();
                          }
                          setShowSuggestion(true);
                        }}
                      >
                        {iaSuggestion
                          ? "Mostrar sugerencias ✨"
                          : "¿Te faltan ingredientes? ¡Pide ayuda a las pixies!"}
                      </button>
                      <img
                        src="../pixie-tip.png"
                        alt="Pixie recomendando"
                        className="pixie-tip-img"
                      />
                    </div>
                  )}

                  {showSuggestion && (
                    <div className="suggestion-box">
                      <button
                        className="pixie-suggestion-btn toggle-btn"
                        onClick={() => setShowSuggestion(false)}
                      >
                        Ocultar sugerencias ✨
                      </button>

                      <h4 className="pixie-title">✨ Las Pixies sugieren:</h4>
                      <div className="pixie-suggestion">
                        {loadingIa ? (
                          <p>Las hadas están pensando... ✨</p>
                        ) : (
                          iaSuggestion
                            .split("\n")
                            .map((parrafo, i) => <p key={i}>{parrafo}</p>)
                        )}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          <h3>Preparación</h3>
          <p className="preparacion">
            {receta.preparacion.split("\n").map((linea, i) => (
              <span key={i}>
                {linea}
                <br />
              </span>
            ))}
          </p>

          <button className="favorite-btn" onClick={handleFavorite}>
            <img
              src={
                !token || !isFavorite
                  ? "/icons/empty_heart.png"
                  : "/icons/full_heart.png"
              }
              title={!token ? "Inicia sesión para guardar en favoritos" : ""}
              alt="Favorito"
            />
          </button>
        </div>

        <div className="comments">
          <h3>Leave a Comment</h3>
          {token ? (
            <form onSubmit={handleSubmitComentario} className="comentario-form">
              {comentarioInvalido && (
                <div className="pixie-invalido">
                  <span>{comentarioInvalido}</span>
                  <img
                    src="/pixie-warning.png"
                    alt="Pixie pointing"
                    className="pixie-warning-img"
                  />
                </div>
              )}
              <textarea
                value={nuevoComentario}
                onChange={(e) => setNuevoComentario(e.target.value)}
                placeholder="Let your thoughts sparkle — type your magic below.... ✨"
                required
              />
              <button type="submit">Comentar</button>
            </form>
          ) : (
            <p className="comentario-aviso">
              Only pixies with an account can share their thoughts! 🔮{" "}
            </p>
          )}

          {comentarios.length === 0 ? (
            <p className="comentario-aviso">
              This page is as quiet as a sleeping pixie... leave a comment to
              wake it up! 🌙
            </p>
          ) : (
            <ul className="comentario-lista">
              {comentarios.map((c) => (
                <li
                  key={c.id}
                  className={`comentario-item ${
                    c.user.id == userId ? "comentario-propio" : ""
                  }`}
                  style={{ position: "relative" }}
                >
                  <div className="comentario-header">
                    <div className="comentario-user">
                      <img
                        src={`/profile/${c.user.avatar}.png`}
                        alt="avatar"
                        className="comentario-avatar"
                      />
                      <span
                        className={`comentario-nick ${
                          c.user.id == userId ? "comentario-yo" : ""
                        }`}
                      >
                        <strong>
                          {c.user.id == userId ? "You" : c.user.nick}
                        </strong>
                      </span>
                    </div>
                    <span className="comentario-fecha">
                      {new Date(c.fecha).toLocaleString("es-ES", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                  {c.habilitado === 0 ? (
                    <p className="comentario-inhabilitado">
                      This comment has been disabled by the Pixie Council for
                      breaking the laws of our realm.
                    </p>
                  ) : (
                    <p className="comentario-texto">{c.texto}</p>
                  )}
                  {token &&
                    !c.yaReportadoPorMi &&
                    c.user.id !== userId &&
                    !c.user.is_admin &&
                    !JSON.parse(sessionStorage.getItem("user"))?.isAdmin &&
                    c.habilitado !== 0 && (
                      <button
                        className="comentario-reportar"
                        onClick={() => {
                          setComentarioAReportar(c.id);
                          setMostrarModal(true);
                        }}
                      >
                        Reportar 🛑
                      </button>
                    )}
                  {/* Modal mágico directamente dentro del comentario */}
                  {mostrarModal && comentarioAReportar === c.id && (
                    <PixieReportModal
                      comentarioId={comentarioAReportar}
                      onClose={() => {
                        setMostrarModal(false);
                        setComentarioAReportar(null);
                        setMensajePixie("");
                        setRazonReporte("");
                      }}
                      razonReporte={razonReporte}
                      setRazonReporte={setRazonReporte}
                      mensajePixie={mensajePixie}
                      onReportar={async () => {
                        const res = await fetch(
                          `https://alejandramm25.iesmontenaranco.com:8000/api/comentarios/${comentarioAReportar}/reportar`,
                          {
                            method: "POST",
                            headers: {
                              "Content-Type": "application/json",
                              Authorization: `Bearer ${token}`,
                            },
                            body: JSON.stringify({ razon: razonReporte }),
                          }
                        );
                        const data = await res.json();
                        if (res.ok) {
                          setComentarios((prev) =>
                            prev.map((c) =>
                              c.id === comentarioAReportar
                                ? { ...c, yaReportadoPorMi: true }
                                : c
                            )
                          );
                        }
                        setMensajePixie(data.mensaje);
                        setRazonReporte("");
                      }}
                    />
                  )}
                  {c.yaReportadoPorMi && (
                    <span className="comentario-reportado">Reportado</span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
