import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import NewRecipe from "./NewRecipe";

export default function EditarReceta() {
  const { id } = useParams();
  const [receta, setReceta] = useState(null);
  const token = sessionStorage.getItem("token");

  useEffect(() => {
    fetch(`https://alejandramm25.iesmontenaranco.com:8000/api/recetas/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        const ingredientesFormateados = data.ingredientes.map((ing) => ({
          nombre: ing.nombre,
          cantidad: String(ing.cantidad), 
          medida: ing.medida,
          imagen: null, 
        }));

        const recetaFormateada = {
          ...data,
          ingredientes: ingredientesFormateados,
        };

        setReceta(recetaFormateada);
      })
      .catch((err) => console.error(err));
  }, [id]);

  if (!receta) return <p>Cargando receta...</p>;

  return <NewRecipe modoEdicion={true} recetaExistente={receta} />;
}
