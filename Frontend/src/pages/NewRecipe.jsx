import { useState, useEffect } from "react";
import "../styles/newRecipe.css";

export default function NewRecipe({
  modoEdicion = false,
  recetaExistente = null,
}) {
  const [form, setForm] = useState({
    nombre: recetaExistente?.nombre || "",
    descripcion: recetaExistente?.descripcion || "",
    preparacion: recetaExistente?.preparacion || "",
    dificultad: recetaExistente?.dificultad || 1,
    porciones: recetaExistente?.porciones || 1,
    estacion_id: recetaExistente?.estacion || "",
    imagen: null,
  });

  const [estaciones, setEstaciones] = useState([]);

  const [ingredientes, setIngredientes] = useState(
    recetaExistente?.ingredientes?.map((ing) => ({
      nombre: ing.nombre,
      cantidad: ing.cantidad,
      medida: ing.medida,
      imagen: null,
    })) || [{ nombre: "", cantidad: "", medida: "", imagen: null }]
  );
  const [mensaje, setMensaje] = useState("");
  const [errores, setErrores] = useState({});

  useEffect(() => {
    // Cargar estaciones desde backend
    fetch("https://alejandramm25.iesmontenaranco.com:8000/api/estaciones")
      .then((res) => res.json())
      .then((data) => setEstaciones(data));
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, files } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "file" ? files[0] : value,
    }));
  };

  const handleIngredientChange = (index, field, value) => {
    const updated = [...ingredientes];
    if (field === "imagen") {
      updated[index][field] = value.target.files[0];
    } else {
      updated[index][field] = value;
    }
    setIngredientes(updated);
  };

  const addIngredient = () => {
    setIngredientes([
      ...ingredientes,
      { nombre: "", cantidad: "", medida: "", imagen: null },
    ]);
  };

  const removeIngredient = (index) => {
    const updated = [...ingredientes];
    updated.splice(index, 1);
    setIngredientes(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = sessionStorage.getItem("token");
    const data = new FormData();

    const nuevosErrores = validarCampos();

    if (Object.keys(nuevosErrores).length > 0) {
      setErrores(nuevosErrores);
      setMensaje(
        "🔮 Some fields need your magical attention before casting the recipe spell."
      );
      return;
    }

    setErrores({});
    setMensaje("");

    // Campos principales
    Object.entries(form).forEach(([key, value]) => {
      if (key === "imagen" && value) {
        data.append("imagen", value);
      } else {
        data.append(key, value);
      }
    });

    // Ingredientes
    ingredientes.forEach((ing, i) => {
      data.append(`ingredientes[${i}][nombre]`, ing.nombre);
      data.append(`ingredientes[${i}][cantidad]`, ing.cantidad);
      data.append(`ingredientes[${i}][medida]`, ing.medida);
      if (ing.imagen) {
        data.append(`ingredientes[${i}][imagen]`, ing.imagen);
      }
    });

    try {
      const url = modoEdicion
        ? `https://alejandramm25.iesmontenaranco.com:8000/api/admin/recetas/${recetaExistente.id}`
        : "https://alejandramm25.iesmontenaranco.com:8000/api/admin/recetas";

      if (modoEdicion) {
        data.append("_method", "PUT");
      }

      const res = await fetch(url, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: data,
      });

      const resData = await res.json();

      if (!res.ok) {
        if (resData.errors) {
          const nuevosErrores = {};

          for (const campo in resData.errors) {
            // Si es un error de ingrediente tipo ingredientes.0.nombre
            if (campo.startsWith("ingredientes.")) {
              const partes = campo.split(".");
              const index = partes[1];
              const subcampo = partes[2];
              nuevosErrores[`ingrediente_${subcampo}_${index}`] =
                resData.errors[campo][0];
            } else if (campo === "nombre") {
              nuevosErrores.nombre =
                "📖 A recipe with that name already exists in the enchanted cookbook!";
            } else {
              nuevosErrores[campo] = resData.errors[campo][0];
            }
          }

          setErrores(nuevosErrores);
        }

        setMensaje("🚫 The spell failed... please review your recipe again.");
        return;
      }

      // Si todo va bien
      if (modoEdicion) {
        setMensaje("✨ The recipe was updated successfully!");
      } else {
        setMensaje("¡Receta creada exitosamente! ✨");
        setForm({
          nombre: "",
          descripcion: "",
          preparacion: "",
          dificultad: 1,
          porciones: 1,
          estacion_id: "",
          imagen: null,
        });
        setIngredientes([
          { nombre: "", cantidad: "", medida: "", imagen: null },
        ]);
      }
      setErrores({});
    } catch (error) {
      setMensaje("Error de conexión con las Pixies del backend 🧚‍♀️");
    }
  };

  //VALIDACIONES
  const validarCampos = () => {
    const nuevosErrores = {};

    if (!form.nombre.trim())
      nuevosErrores.nombre =
        "✨ The recipe needs a name to be whispered by the wind.";
    else if (/\d/.test(form.nombre))
      nuevosErrores.nombre =
        "📖 Recipe names must not contain numbers — magic doesn't recognize them!";
    if (!form.descripcion.trim())
      nuevosErrores.descripcion =
        "📜 A description is needed for the spell to be complete.";
    if (!form.preparacion.trim())
      nuevosErrores.preparacion =
        "✨ Please describe how the magic unfolds in preparation.";
    if (!form.estacion_id)
      nuevosErrores.estacion_id =
        "🌸 Choose a season or the fairies will be confused.";
    if (!form.dificultad || form.dificultad < 1 || form.dificultad > 5)
      nuevosErrores.dificultad =
        "🧙 Difficulty must range from 1 (gentle spell) to 5 (ancient ritual).";
    if (!form.porciones || form.porciones < 1 || form.dificultad > 15)
      nuevosErrores.porciones =
        "🍽️ Every recipe must serve at least one hungry soul, but no more than fifteen!";

    ingredientes.forEach((ing, i) => {
      if (!ing.nombre.trim())
        nuevosErrores[`ingrediente_nombre_${i}`] =
          "🌿 Name the ingredient or it won’t be summoned.";
      else if (/\d/.test(ing.nombre))
        nuevosErrores[`ingrediente_nombre_${i}`] =
          "🌿 Ingredient names cannot contain numbers — the magic won't recognize them.";

      if (!ing.cantidad.trim())
        nuevosErrores[`ingrediente_cantidad_${i}`] =
          "📏 How much of it do you need?";
      if (!ing.medida.trim())
        nuevosErrores[`ingrediente_medida_${i}`] =
          "⚖️ Specify the magical unit of measure.";
    });

    return nuevosErrores;
  };

  return (
    <div className="new-recipe-container">
      <h2>
        {" "}
        {modoEdicion
          ? "📝 Edit Your Enchanted Recipe"
          : "✨ Add a New Magical Recipe ✨"}
      </h2>
      {mensaje && <p className="mensaje-magico">{mensaje}</p>}
      <form
        onSubmit={handleSubmit}
        className="new-recipe-form"
        encType="multipart/form-data"
      >
        <label>
          Nombre de la receta:
          <input
            type="text"
            name="nombre"
            value={form.nombre}
            onChange={handleInputChange}
          />
          {errores.nombre && <p className="mensaje-error">{errores.nombre}</p>}
        </label>

        <label>
          Descripción:
          <textarea
            name="descripcion"
            value={form.descripcion}
            onChange={handleInputChange}
          />
          {errores.descripcion && (
            <p className="mensaje-error">{errores.descripcion}</p>
          )}
        </label>

        <label>
          Preparación:
          <textarea
            name="preparacion"
            value={form.preparacion}
            onChange={handleInputChange}
          />
          {errores.preparacion && (
            <p className="mensaje-error">{errores.preparacion}</p>
          )}
        </label>

        <label>
          Dificultad:
          <input
            type="number"
            name="dificultad"
            value={form.dificultad}
            onChange={handleInputChange}
          />
          {errores.dificultad && (
            <p className="mensaje-error">{errores.dificultad}</p>
          )}
        </label>

        <label>
          Porciones:
          <input
            type="number"
            name="porciones"
            value={form.porciones}
            onChange={handleInputChange}
          />
          {errores.porciones && (
            <p className="mensaje-error">{errores.porciones}</p>
          )}
        </label>

        <label>
          Estación:
          <select
            name="estacion_id"
            value={form.estacion_id}
            onChange={handleInputChange}
          >
            <option value="">--Selecciona estación--</option>
            {estaciones.map((e) => (
              <option key={e.id} value={e.id}>
                {e.nombre}
              </option>
            ))}
          </select>
          {errores.estacion_id && (
            <p className="mensaje-error">{errores.estacion_id}</p>
          )}
        </label>

        <label>
          Imagen de la receta (opcional):
          <input type="file" name="imagen" onChange={handleInputChange} />
        </label>

        <h3>Ingredientes ✨</h3>
        {ingredientes.map((ing, index) => (
          <div key={index} className="ingrediente-box">
            <div className="input-group">
              <input
                type="text"
                placeholder="Nombre del ingrediente"
                value={ing.nombre}
                onChange={(e) =>
                  handleIngredientChange(index, "nombre", e.target.value)
                }
              />
              {errores[`ingrediente_nombre_${index}`] && (
                <p className="mensaje-error">
                  {errores[`ingrediente_nombre_${index}`]}
                </p>
              )}
            </div>
            <div className="input-group">
              <input
                type="number"
                placeholder="Cantidad"
                value={ing.cantidad}
                onChange={(e) =>
                  handleIngredientChange(index, "cantidad", e.target.value)
                }
              />
              {errores[`ingrediente_cantidad_${index}`] && (
                <p className="mensaje-error">
                  {errores[`ingrediente_cantidad_${index}`]}
                </p>
              )}
            </div>
            <div className="input-group">
              <input
                type="text"
                placeholder="Medida"
                value={ing.medida}
                onChange={(e) =>
                  handleIngredientChange(index, "medida", e.target.value)
                }
              />
              {errores[`ingrediente_medida_${index}`] && (
                <p className="mensaje-error">
                  {errores[`ingrediente_medida_${index}`]}
                </p>
              )}
            </div>
            <input
              type="file"
              onChange={(e) => handleIngredientChange(index, "imagen", e)}
            />
            {ingredientes.length > 1 && (
              <button type="button" onClick={() => removeIngredient(index)}>
                Eliminar
              </button>
            )}
          </div>
        ))}
        <button type="button" onClick={addIngredient}>
          + Añadir ingrediente
        </button>

        <button type="submit">
          {modoEdicion ? "🧙‍♀️ Update recipe" : "✨ Crear receta ✨"}
        </button>
      </form>
    </div>
  );
}
