import { useState, useEffect } from "react";
import "../styles/about.css";
import emailjs from "emailjs-com";

export default function About() {
  const [email, setEmail] = useState("");
  const [suggestion, setSuggestion] = useState("");
  const [success, setSuccess] = useState(false);

  const [emailError, setEmailError] = useState("");
  const [suggestionError, setSuggestionError] = useState("");

    useEffect(() => {
    const userData = sessionStorage.getItem("user");
    if (userData) {
      const parsed = JSON.parse(userData);
      if (parsed.email) {
        setEmail(parsed.email);
      }
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    let valid = true;

  
    if (!email || !email.includes("@") || !email.includes(".")) {
        setEmailError("Please enter a valid enchanted email 📩");
        valid = false;
    } else {
        setEmailError("");
    }

    if (suggestion.trim().length < 8) {
        setSuggestionError("🌿 Your spell must be at least 8 characters long!");
        valid = false;
    } else {
        setSuggestionError("");
    }

    if (!valid) return;

    const serviceID = 'service_j5jsetl';
    const templateID = 'template_ji7a2uy';
    const userID = 'b_MOexjcRJ-At4mwE'; 

    const templateParams = {
        from_name: email,
        message: suggestion,
        email: email
    };

    emailjs.send(serviceID, templateID, templateParams, userID)
        .then((response) => {
            console.log('Correo enviado con éxito!', response.status, response.text);
            setSuccess(true);
            setEmail("");
            setSuggestion("");
            setTimeout(() => {
                setSuccess(false);
            }, 3000);
        })
        .catch((err) => {
            console.error('Error al enviar', err);
        });
};

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  };

  const handleSuggestionChange = (e) => {
    setSuggestion(e.target.value);
  };


  return (
    <div className="about-container">
      <div className="about-box">
        <h2>✨ Welcome to Pixie Pantry ✨</h2>
        <p>
          In this cozy corner of the web, magic meets flavor. Here, pixies share
          enchanted recipes passed down through whispers of the forest. 🍄🌙
        </p>
        <p>
          If you dont know how to benefit from ingredients in your pantry, this
          is the right place, let pixie do it for you!🧚‍♀️
        </p>
        <p>
          Got a recipe idea? A sprinkle of inspiration? Or maybe a magical
          suggestion to help our pantry grow? Send your spark below! ✨
        </p>
      </div>
      <div className="sparkle-container">
        {[...Array(8)].map((_, i) => (
          <span key={i} className="sparkle"></span>
        ))}
      </div>
      {/* Fila inferior con Pixie + formulario */}
      <div className="about-row">
        {/* Lado derecho: el formulario */}
        <div>
          <form className="about-form" onSubmit={handleSubmit}>
            <label>
              Your enchanted email:
              <input
                type="email"
                value={email}
                onChange={handleEmailChange}
                placeholder="pixie@magicmail.com"
              />
            </label>
            {emailError && <p className="error-glow">{emailError}</p>}
            {success && (
              <p className="success-message">
                Your idea was sent with sparkles! 🌟
              </p>
            )}
            <label>
              Your suggestion ✨:
              <textarea
                value={suggestion}
                onChange={handleSuggestionChange}
                placeholder="Tell us your suggestions, cozy recipe idea or magic spell..."
              />
            </label>
            {suggestionError && <p className="error-glow">{suggestionError}</p>}
            <button type="submit">💫 Send Suggestion</button>
          </form>
        </div>
        <div>
          {/* Lado izquierdo: imagen de la Pixie */}
          <div className="pixie-side">
            <p className="pixie-idea-text">
              <em>“I've got a cozy recipe idea!”</em>
            </p>
            <img src="/pixie-idea.png" alt="Pixie with idea" />
          </div>
        </div>
      </div>
    </div>
  );
}
