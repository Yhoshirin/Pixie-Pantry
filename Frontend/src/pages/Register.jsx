import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/register.css";

export default function Register() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [errores, setErrores] = useState({});
  const [mensajeMagico, setMensajeMagico] = useState("");

  const [formData, setFormData] = useState({
    nick: "",
    nombre: "",
    apellido: "",
    email: "",
    password: "",
    password_confirmation: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const validarCampos = () => {
    const nuevosErrores = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.nick.trim()) {
      nuevosErrores.nick = ["Pick a magical nickname! ✨"];
    } else if (formData.nick.trim().length < 3) {
      nuevosErrores.nick = [
        "Your pixie nickname must be at least 3 characters long 🧚‍♀️",
      ];
    }

    if (!formData.nombre.trim()) {
      nuevosErrores.nombre = ["Your name is part of your magic ✨"];
    } else if (formData.nombre.trim().length < 3) {
      nuevosErrores.nombre = [
        "Your name must have at least 3 letters of power ✨",
      ];
    }

    if (!formData.apellido.trim()) {
      nuevosErrores.apellido = ["Don't forget your fairy surname! 🌸"];
    } else if (formData.apellido.trim().length < 3) {
      nuevosErrores.apellido = ["Fairy surnames need at least 3 letters 🌺"];
    }

    if (!formData.email.trim()) {
      nuevosErrores.email = ["Your email is required for pixie contact! 📨"];
    } else if (!emailRegex.test(formData.email)) {
      nuevosErrores.email = ["That doesn't look like a valid pixie email!"];
    }

    if (formData.password.length < 6) {
      nuevosErrores.password = ["Password must be at least 6 spells long 🔐"];
    }

    if (formData.password !== formData.password_confirmation) {
      nuevosErrores.password_confirmation = [
        "Passwords must match to unlock the pantry 🔑",
      ];
    }

    return nuevosErrores;
  };
  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrores({});

    const nuevosErrores = validarCampos();
    if (Object.keys(nuevosErrores).length > 0) {
      setErrores(nuevosErrores);
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("https://alejandramm25.iesmontenaranco.com:8000/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setMensajeMagico(
          "🌸 You’ve joined the enchanted pantry — welcome to the community! 🌸"
        );
        setTimeout(() => {
          setMensajeMagico("");
          navigate("/login");
        }, 4000); // 4 segundos de magia antes de redirigir
      } else {
        setErrores(data.errors || {});
      }
    } catch (error) {
      console.error("Error del servidor:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-wrapper">
      <div className="image-contain">
        <div className="pixie-wrapper">
          <p className="pixie-quote">
            A pinch of love, a spoonful of cozy food
          </p>
          <img
            src="/pixie_cook.png"
            alt="Pixie cooking"
            className="pixie-register"
          />
          <div className="fire-particles">
            <span></span>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>

      <div className="sparkle-container">
        {[...Array(8)].map((_, i) => (
          <span key={i} className="sparkle"></span>
        ))}
      </div>

      <div className="form-container">
        <div className="register-container">
          {mensajeMagico && (
            <div className="mensaje-magico">{mensajeMagico}</div>
          )}

          <h2 className="register-title">Create Your Account</h2>
          <form className="register-form" onSubmit={handleRegister}>
            <label>
              Nick
              <input
                type="text"
                name="nick"
                placeholder="Tu nick"
                onChange={handleChange}
              />
              {errores.nick && <p className="error-glow">{errores.nick[0]}</p>}
            </label>
            <label>
              Nombre
              <input
                type="text"
                name="nombre"
                placeholder="Tu nombre"
                onChange={handleChange}
              />
              {errores.nombre && (
                <p className="error-glow">{errores.nombre[0]}</p>
              )}
            </label>
            <label>
              Apellido
              <input
                type="text"
                name="apellido"
                placeholder="Tu apellido"
                onChange={handleChange}
              />
              {errores.apellido && (
                <p className="error-glow">{errores.apellido[0]}</p>
              )}
            </label>
            <label>
              Correo electrónico
              <input
                type="text"
                name="email"
                placeholder="correo@pixie.com"
                onChange={handleChange}
              />
              {errores.email && (
                <p className="error-glow">{errores.email[0]}</p>
              )}
            </label>
            <label>
              Contraseña
              <input
                type="password"
                name="password"
                placeholder="••••••••"
                onChange={handleChange}
              />
              {errores.password && (
                <p className="error-glow">{errores.password[0]}</p>
              )}
            </label>
            <label>
              Repite tu contraseña
              <input
                type="password"
                name="password_confirmation"
                placeholder="••••••••"
                onChange={handleChange}
              />
              {errores.password_confirmation && (
                <p className="error-glow">{errores.password_confirmation[0]}</p>
              )}
            </label>

            {loading || mensajeMagico ? (
              <div className="magic-loader-wrapper">
                {loading && (
                  <>
                    <img
                      src="/cucharita_magica.png"
                      alt="Loading..."
                      className="cucharita-gif"
                    />
                    <p className="loading-message">Stirring the magic...</p>
                    <div className="sparkle-layer">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className={`sparkle sparkle-${i}`} />
                      ))}
                    </div>
                  </>
                )}
              </div>
            ) : (
              <button type="submit" className="register-button">
                ✨ Unlock the Pantry
              </button>
            )}

          </form>
        </div>
      </div>
    </div>
  );
}
