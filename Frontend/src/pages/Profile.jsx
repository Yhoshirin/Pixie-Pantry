import { useEffect, useState } from "react";
import "../styles/profile.css";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({
    nick: "",
    nombre: "",
    apellido: "",
    email: "",
    avatar: "",
  });
  const [avatarIndex, setAvatarIndex] = useState(0);
  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState("");

  const avatarOptions = [
    "pixie1",
    "pixie2",
    "pixie3",
    "pixie4",
    "pixie5",
    "pixie6",
    "pixie7",
    "pixie8",
    "pixie9",
    "pixie10",
    "pixie11",
    "pixie12",
    "pixie13",
    "pixie14",
    "pixie15",
    "pixie16",
  ];

  const currentAvatar = avatarOptions[avatarIndex];
  const token = sessionStorage.getItem("token");

  useEffect(() => {
    const userData = sessionStorage.getItem("user");
   
    if (userData) {
      try {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        setForm(parsedUser);

        //Si el usuario tiene un avatar ya elegido, ubicamos su índice
        const index = avatarOptions.findIndex((av) => av === parsedUser.avatar);
        if (index !== -1) setAvatarIndex(index);
      } catch (err) {
        console.error("Error parsing user data from sessionStorage", err);
      }
    }
  }, []);

  useEffect(() => {
    setForm((prevForm) => ({
      ...prevForm,
      avatar: avatarOptions[avatarIndex],
    }));
  }, [avatarIndex]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    const res = await fetch(
      `https://alejandramm25.iesmontenaranco.com:8000/api/check-nick?nick=${form.nick}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    const data = await res.json();

    if (!data.available) {
      setErrors({ nick: "That pixie name is already taken!" });
      return;
    }

    const response = await fetch("https://alejandramm25.iesmontenaranco.com:8000/api/perfil", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        nick: form.nick,
        nombre: form.nombre,
        apellido: form.apellido,
        avatar: form.avatar,
      }),
    });

    if (response.ok) {
      const updatedUser = await response.json();
      sessionStorage.setItem("user", JSON.stringify(updatedUser.user));
      window.dispatchEvent(new Event("userUpdated"));
      setSuccessMsg("✨ Your lore has been rewritten by the pixies! ✨");
      setTimeout(() => setSuccessMsg(""), 3000);
    } else {
      setSuccessMsg("Oh no! The pixies couldn't update your profile.");
      setTimeout(() => setSuccessMsg(""), 3000);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (form.nick.length > 15) {
      newErrors.nick = "Pixie nicknames can't be longer than 15 characters!";
    }

    if (form.nombre.length > 15) {
      newErrors.nombre = "That name is too legendary! Use 15 letters or less.";
    }

    if (form.apellido.length > 15) {
      newErrors.apellido = "Last names must fit on the scroll! Max 15 letters.";
    }

    if (form.nick.length < 3) {
      newErrors.nick =
        "Your pixie nickname must be at least 3 characters long!";
    } else if (!/^[a-zA-Z0-9_-]+$/.test(form.nick)) {
      newErrors.nick =
        "Only letters, numbers, hyphens (-), and underscores (_) are allowed for pixie nicknames!";
    }

    if (form.nombre.length < 3) {
      newErrors.nombre = "The name must sparkle with at least 3 letters!";
    } else if (!/^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s]+$/.test(form.nombre)) {
      newErrors.nombre =
        "Only letters and magical accents are allowed in your name!";
    }

    if (form.apellido.length < 3) {
      newErrors.apellido = "The last name needs more magic!";
    } else if (!/^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s]+$/.test(form.apellido)) {
      newErrors.apellido =
        "Only letters and magical accents are allowed in your last name!";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  return (
    <div className="all-container">
      <div className="sparkle-container">
        {[...Array(11)].map((_, i) => (
          <span key={i} className="sparkle-profile"></span>
        ))}
      </div>
      <div className="profile-container">
        {user ? (
          <>
            <h1 className="pixie-greeting fade-in">
              Welcome back, {form.nick}!
            </h1>
            <h3 className="pixie-subtitle">
              Here only you and the pixies can read your lore…🌙
            </h3>
            <div className="avatar-selector fade-in">
              <p className="selector-label">
                Choose your Pantry's Guardian Pixie:
              </p>

              <div className="avatar-div">
                <div className="avatar-carousel">
                  <button
                    className="carousel-arrow left"
                    onClick={() =>
                      setAvatarIndex(
                        (prev) =>
                          (prev - 1 + avatarOptions.length) %
                          avatarOptions.length
                      )
                    }
                  >
                    ⬅
                  </button>

                  <div className="carousel-avatar-frame">
                    <img
                      src={`/profile/${currentAvatar}.png`}
                      alt="Selected avatar"
                      className="carousel-avatar-image"
                    />
                  </div>

                  <button
                    className="carousel-arrow right"
                    onClick={() =>
                      setAvatarIndex(
                        (prev) => (prev + 1) % avatarOptions.length
                      )
                    }
                  >
                    ➡
                  </button>
                </div>

                {/* Mensaje mágico, justo debajo del avatar */}
                {successMsg && (
                  <div className="pixie-mensaje-perfil">{successMsg}</div>
                )}
              </div>
            </div>

            <form
              className="profile-form fade-in"
              onSubmit={(e) => e.preventDefault()}
            >
              <label>
                Nick:
                <input
                  name="nick"
                  value={form.nick}
                  onChange={handleChange}
                  maxLength={15}
                />
                {errors.nick && (
                  <span className="pixie-error">{errors.nick}</span>
                )}
              </label>

              <label>
                Name:
                <input
                  name="nombre"
                  value={form.nombre}
                  onChange={handleChange}
                  maxLength={15}
                />
                {errors.nombre && (
                  <span className="pixie-error">{errors.nombre}</span>
                )}
              </label>

              <label>
                Last Name:
                <input
                  name="apellido"
                  value={form.apellido}
                  onChange={handleChange}
                  maxLength={15}
                />
                {errors.apellido && (
                  <span className="pixie-error">{errors.apellido}</span>
                )}
              </label>

              <label>
                Email:
                <input name="email" value={form.email} readOnly />
                <span className="pixie-info">
                  For magical security reasons, your email cannot be changed. If
                  you wish to update it, please contact the pixies through the
                  <a href="/about" className="pixie-link">
                    {" "}
                    About page
                  </a>
                  .
                </span>
              </label>

              <button
                type="button"
                className="pixie-btn"
                onClick={handleSubmit}
              >
                ✨ Update Changes ✨
              </button>
            </form>
          </>
        ) : (
          <p>Summoning your profile... 🔮</p>
        )}
      </div>
    </div>
  );
}
