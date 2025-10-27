import React, { useEffect, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom';

export default function RecipeColumn({ title,  icon, endpoint, className = '' }) {
  const [recipes, setRecipes] = useState([])
  const navigate = useNavigate();


  useEffect(() => {
    fetch(`https://alejandramm25.iesmontenaranco.com:8000/api/${endpoint}`)
      .then(response => {
        if (!response.ok) {
          throw new Error('Error al cargar recetas')
        }
        return response.json()
      })
      .then(data => {
        // Si es solo una receta, convertirla en array para map()
        setRecipes(Array.isArray(data) ? data : [data])
      })
      .catch(error => console.error(error))
  }, [endpoint])

  const handleClick = (id) => {
    navigate(`/receta/${id}`);
  };

  return (
    <div className={`recipe-column ${className}`}>
      <div className='div-title'>
      <img className="column-icon" src={icon}></img>
      <h2>{title}</h2>
      </div>
      {recipes.map((receta) => (
        <div
          key={receta.id}
          className="recipe-card"
          onClick={() => handleClick(receta.id)}
          style={{ cursor: 'pointer' }}
        >
          <h3 className="column-title">{receta.nombre}</h3>
        </div>
      ))}
    </div>
  )
}
