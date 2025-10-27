import { useEffect, useState } from "react";
import RecipeCard from "../components/RecipeCard";
import "../styles/favorites.css";
import { Link } from "react-router-dom";

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const token = sessionStorage.getItem("token");

  useEffect(() => {
    fetch("https://alejandramm25.iesmontenaranco.com:8000/api/favoritos", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => setFavorites(data))
      .catch((err) => console.error("Error loading favorites", err));
  }, []);

  const removeFavorite = async (recetaId) => {
    try {
      const response = await fetch(
        `https://alejandramm25.iesmontenaranco.com:8000/api/favoritos/${recetaId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.ok) {
        setFavorites((prev) => prev.filter((r) => r.id !== recetaId));
      } else {
        console.error("Failed to remove favorite");
      }
    } catch (err) {
      console.error("Error removing favorite", err);
    }
  };

  return (
    <section className="favorites-view">
      <h2 className="favorites-title">Your Favorite Recipes 💜</h2>

      {favorites.length === 0 ? (
        <div className="no-favorites">
          <img
            src="/pixie-heart.png"
            alt="Pixie with heart"
            className="no-favorites-img"
          />
          <p className="no-favorites-text">
            You haven’t favorited any recipes yet!
            <br />
            You can mark your favorite dishes with a magical heart — even all of
            them!
            <Link to="/recipes">
              ✨ Browse All Recipes ✨
            </Link>
          </p>
        </div>
      ) : (
        <div className="recipes-grid">
          {favorites.map((receta) => (
            <div key={receta.id} className="favorite-card-wrapper">
              <div className="card-inner">
                <RecipeCard className="card-fav" receta={receta}  />
                <button
                  className="remove-fav-btn"
                  onClick={() => removeFavorite(receta.id)}
                  title="Remove from favorites"
                >
                  ❌
                </button>
              </div>
            </div>

          ))}
        </div>
      )}
    </section>
  );
}
