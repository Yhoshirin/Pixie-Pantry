import { useNavigate } from "react-router-dom";
import "../styles/hero.css";
import heroImg from "../assets/pixie-banner.png";

export default function Hero() {
  const navigate = useNavigate();

  const token = sessionStorage.getItem("token");
  const user = JSON.parse(sessionStorage.getItem("user"));
  const isLoggedIn = !!token;
  const nick = user?.nick;

 return (
    <section
      className="hero-section"
      style={{ backgroundImage: `url(${heroImg})` }}
    >
      <div className="hero-overlay">
        <div className="hero-title">
          {isLoggedIn && user?.isAdmin ? (
            <>
              <span className="hero-subtitle">Thank you for coming</span>
              <h1 className="hero-main">
                The Fairy Council is waiting for you...
              </h1>
            </>
          ) : (
            <>
              <span className="hero-subtitle">
                {isLoggedIn
                  ? "Pixie sensed your return..."
                  : "DISCOVER THE"}
              </span>
              <h1 className="hero-main">
                {isLoggedIn
                  ? `Welcome back, ${nick}`
                  : "Tastiest Spells from Your Pantry"}
              </h1>
            </>
          )}
        </div>

        <p className="subtitle">
          {isLoggedIn && user?.isAdmin
            ? "Let your wisdom illuminate the pantry realm ✨"
            : isLoggedIn
            ? "Your presence rekindles the warmth of the pantry ✨"
            : "A warm and inviting space to savor the best recipes with a sprinkle of magic in your pantry ✨"}
        </p>

        {!user?.isAdmin && (
          <button
            className="register-btn"
            onClick={() => navigate(isLoggedIn ? "/mypantries" : "/register")}
          >
            <span className="btn-icon">{isLoggedIn ? "🗝️" : "📜🖋️"}</span>
            {isLoggedIn
              ? "Walking through Your Pantries"
              : "Summon Your First Recipe"}
          </button>
        )}
      </div>
    </section>
  );
}
