import React from 'react'
import {useNavigate} from "react-router-dom";
import '../styles/recipeCard.css'

export default function RecipeCard({ receta , className = ""}) {
  const renderStars = (nivel) => {
    const total = 5
    return '★'.repeat(nivel) + '☆'.repeat(total - nivel)
  }

  const navigate = useNavigate();
  const handleClick = () => {
    navigate(`/receta/${receta.id}`);
  };

  return (
    <div className={`recipe-card-all ${className}`} onClick={handleClick}>
   
    {receta.imagen && (
      <img
        src={`https://alejandramm25.iesmontenaranco.com:8000/imagenes/recetas/${receta.imagen}`}
        alt={receta.nombre}
        className="recipe-img"
      />
    )}
    
    <div className="recipe-content">
      <h3>{receta.nombre}</h3>
      <p className="recipe-meta">
        🍴 {receta.porciones} porciones
        <img
            src="/icons/lvl.png"
            alt="Nivel"
            className="lvl-icon"
          />
        :{" "}
        
        <span className="stars">{renderStars(receta.dificultad || 0)}</span>
      </p>

        {/* Aquí los iconos de alérgenos */}
        {receta.food_restrictions?.length > 0 && (
          <div className="allergens">
            {receta.food_restrictions.map(r => (
              <img
                key={r.id}
                src={`https://alejandramm25.iesmontenaranco.com:8000/imagenes/alergenos/${r.imagen}.png`}
                alt={r.nombre}
                title={r.nombre}
                className="allergen-icon"
              />
            ))}
          </div>
        )}
    </div>
  </div>
  
  );
}
