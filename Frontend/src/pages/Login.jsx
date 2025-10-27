import "../styles/login.css";
import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (!email.includes("@") || !email.includes(".")) {
      setError("Your email needs a magical touch... like an '@' and a '.'.");
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError("Your password required at least 6 magical runes!");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("https://alejandramm25.iesmontenaranco.com:8000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "The spell didn't take effect... try again.");
      } else {
        sessionStorage.setItem("token", data.token);
        sessionStorage.setItem("user", JSON.stringify(data.user));

        // 🧚 Obtener las despensas del usuario
        try {
          const pantriesResponse = await fetch(
            "https://alejandramm25.iesmontenaranco.com:8000/api/usuario/despensas",
            {
              headers: {
                Authorization: `Bearer ${data.token}`,
              },
            }
          );

          const pantries = await pantriesResponse.json();

          if (
            pantries.length > 0 &&
            !sessionStorage.getItem("activePantryId")
          ) {
            sessionStorage.setItem("activePantryId", pantries[0].id);
          } else if (pantries.length === 0) {
            sessionStorage.removeItem("activePantryId");
          }
        } catch (error) {
          console.error("Error fetching pantries:", error);
        }

        window.location.href = "/";
      }
    } catch (error) {
      setError("Unable to reach the magical tower (server).");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-wrapper">
      <div className="image-container">
        <div className="pixie-wrapper">
          <p className="pixie-quote">
            Only those who dream of cozy recipes may enter...
          </p>
          <img
            src="/sleepy_pixie.png"
            alt="Sleeping Pixie with Keys"
            className="pixie-login"
          />
        </div>
      </div>

      <div className="sparkle-container">
        {[...Array(8)].map((_, i) => (
          <span key={i} className="sparkle"></span>
        ))}
      </div>

      <div className="form-container">
        <div className="login-container">
          <h2 className="login-title">Welcome Back</h2>
          <form className="login-form" onSubmit={handleSubmit}>
            <label>
              Correo electrónico
              <input
                type="text"
                name="email"
                placeholder="correo@pixie.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
            <label>
              Contraseña
              <input
                type="password"
                name="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>

            {error && (
              <p className="mensaje-error">
                🧙‍♀️{" "}
                {error.includes("banned") ? (
                  <>
                    The Pixie Council has banned your access to this enchanted
                    realm. Contact us in the{" "}
                    <a href="/about" className="pixie-ban">
                      about section
                    </a>{" "}
                    if you believe this is a mistake.
                  </>
                ) : (
                  error
                )}
              </p>
            )}

            {loading ? (
              <div className="magic-loader-wrapper">
                <img
                  src="/cucharita_magica.png"
                  alt="Loading..."
                  className="cucharita-gif"
                />
                <p className="loading-message">Unlocking the pantry...</p>
                <div className="sparkle-layer">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={`sparkle sparkle-${i}`} />
                  ))}
                </div>
              </div>
            ) : (
              <button type="submit" className="login-button">
                🔓 Enter the Pantry
              </button>
            )}

            <p className="register-link">
              New to Pixie Pantry?{" "}
              <a href="/register">Let the magic begin here</a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
