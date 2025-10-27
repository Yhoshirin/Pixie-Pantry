import React, { useState, useEffect } from "react";
import "../styles/pantryView.css";
import RecipeCard from "../components/RecipeCard";
import { Link } from "react-router-dom";

export default function PantryView() {
  // Estados
  const [pantry, setPantry] = useState([]);
  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [selectedSeasons, setSelectedSeasons] = useState([]);
  const [selectedAllergens, setSelectedAllergens] = useState([]);
  const [theme, setTheme] = useState("basket");
  const [searchTerm, setSearchTerm] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [allergenOptions, setAllergenOptions] = useState([]);

  const [showAllergenMessage, setShowAllergenMessage] = useState(false);
  const [seasonOptions, setSeasonOptions] = useState([]);
  const [pantries, setPantries] = useState([]);
  const [activePantryId, setActivePantryId] = useState(null);
  const [showNameInput, setShowNameInput] = useState(false);
  const [newPantryName, setNewPantryName] = useState("");
  const [savedTheme, setSavedTheme] = useState("basket");
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [pantryToDelete, setPantryToDelete] = useState(null);
  const [pantryError, setPantryError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [pixieMessage, setPixieMessage] = useState("");


  const [useIngredientsFilter, setUseIngredientsFilter] = useState(false);
  const [recipes, setRecipes] = useState([]);

  const token = sessionStorage.getItem("token");

  // Cargar despensa inicial y apariencia
  useEffect(() => {
    fetch("https://alejandramm25.iesmontenaranco.com:8000/api/usuario/despensas", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        setPantries(data);
        if (data.length > 0) {
          const storedPantryId = sessionStorage.getItem("activePantryId");
          const foundPantry = data.find(
            (p) => p.id === parseInt(storedPantryId)
          );
          const pantryToUse = foundPantry ? foundPantry : data[0];

          setActivePantryId(pantryToUse.id);
          const tema = pantryToUse.apariencia || "basket";
          setTheme(tema);
          setSavedTheme(tema);
        }
      })
      .catch(() => { });
  }, []);

  // Buscar sugerencias cuando escribe
  useEffect(() => {
    if (!searchTerm) {
      setSuggestions([]);
      return;
    }
    const controller = new AbortController();
    fetch(
      `https://alejandramm25.iesmontenaranco.com:8000/api/ingredients?search=${encodeURIComponent(
        searchTerm
      )}`,
      {
        signal: controller.signal,
      }
    )
      .then((res) => res.json())
      .then((data) => setSuggestions(data || []))
      .catch(() => { });
    return () => controller.abort();
  }, [searchTerm]);

  // Useffect de todos los alérgenos
  useEffect(() => {
    fetch("https://alejandramm25.iesmontenaranco.com:8000/api/alergenos")
      .then((res) => res.json())
      .then((data) => setAllergenOptions(data));
  }, []);

  // Alternar selección genérica
  const toggle = (value, array, setArray) => {
    setArray(
      array.includes(value)
        ? array.filter((i) => i !== value)
        : [...array, value]
    );
  };

  //Sacar las estaciones

  useEffect(() => {
    fetch("https://alejandramm25.iesmontenaranco.com:8000/api/estaciones")
      .then((res) => res.json())
      .then((data) => setSeasonOptions(data))
      .catch(() => { });
  }, []);

  // Añadir ingrediente seleccionado
  const addIngredient = (itemName) => {
    fetch("https://alejandramm25.iesmontenaranco.com:8000/api/addIngrediente", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        ingredient: itemName,
        pantry_id: activePantryId,
      }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Error al añadir ingrediente");
        return fetch(
          `https://alejandramm25.iesmontenaranco.com:8000/api/despensas/${activePantryId}/ingredientes`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
      })
      .then((res) => res.json())
      .then((data) => {
        setPantry(data);
        setSearchTerm("");
        setSuggestions([]);
      })
      .catch(() => { });
  };

  // Quitar ingrediente
  const removeIngredient = (itemName) => {
    fetch("https://alejandramm25.iesmontenaranco.com:8000/api/removeIngrediente", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ ingredient: itemName, pantry_id: activePantryId }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Error al borrar ingrediente");
        // 🔄 Refrescar ingredientes desde el backend
        return fetch(
          `https://alejandramm25.iesmontenaranco.com:8000/api/despensas/${activePantryId}/ingredientes`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
      })
      .then((res) => res.json())
      .then((data) => setPantry(data))
      .catch(() => { });
  };

  //Cargar ingredientes guardados
  useEffect(() => {
    if (!activePantryId) return;

    fetch(
      `https://alejandramm25.iesmontenaranco.com:8000/api/despensas/${activePantryId}/ingredientes`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )
      .then((res) => res.json())
      .then((data) => {
        setPantry(data);
        setSelectedIngredients([]);
        setUseIngredientsFilter(false);
        setSelectedSeasons([]);
      })
      .catch(() => { });
  }, [activePantryId]);

  // añadir y quitar alérgenos
  const toggleAlergeno = (id) => {
    const isSelected = selectedAllergens.includes(id);
    const updated = isSelected
      ? selectedAllergens.filter((a) => a !== id)
      : [...selectedAllergens, id];

    setSelectedAllergens(updated);

    fetch(`https://alejandramm25.iesmontenaranco.com:8000/api/usuario/alergenos`, {
      method: isSelected ? "DELETE" : "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ id }),
    })
      .then(() => {
      })
      .catch(() => { });
  };

  //mostrar alergenos del usuario
  useEffect(() => {
    fetch("https://alejandramm25.iesmontenaranco.com:8000/api/usuario/alergenos", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => setSelectedAllergens(data))
      .catch(() => { });
  }, []);

  //Creación de despensa
  const handleCreatePantry = () => {
    if (!newPantryName) {
      setPantryError(
        "Your Pixie Guardian needs to know a name for the pantry!"
      );
      return;
    }
    fetch("https://alejandramm25.iesmontenaranco.com:8000/api/usuario/despensas", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ nombre: newPantryName }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Nombre duplicado o error");
        return res.json();
      })
      .then((nuevaPantry) => {
        setPantries((prev) => [...prev, nuevaPantry]);
        setActivePantryId(nuevaPantry.id);
        sessionStorage.setItem("activePantryId", nuevaPantry.id);
        setNewPantryName("");
        setPantryError("");
        setSuccessMessage("🌟 Your pantry has been conjured successfully!");
        setTimeout(() => setSuccessMessage(""), 5000);
      })
      .catch(() => {
        setPantryError("That pantry name is already enchanted! Try another 🌸");
      });
  };

  //Borrar depensas.
  const handleDeletePantry = (id) => {
    fetch(`https://alejandramm25.iesmontenaranco.com:8000/api/usuario/despensas/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Error al eliminar");
        // Filtra la lista
        setPantries((prev) => prev.filter((p) => p.id !== id));
        // Elige otra si había más
        setActivePantryId((prev) => {
          const restantes = pantries.filter((p) => p.id !== id);
          const nuevoId = restantes.length > 0 ? restantes[0].id : null;

          if (nuevoId) {
            sessionStorage.setItem("activePantryId", nuevoId);
          } else {
            sessionStorage.removeItem("activePantryId");
          }

          return nuevoId;

        });
      })
      .catch(() => alert("No se pudo eliminar la despensa"));
  };

  //guardar el tema cuando se modifique falta el back
  const saveThemeChange = () => {
    fetch(
      `https://alejandramm25.iesmontenaranco.com:8000/api/usuario/despensas/${activePantryId}/tema`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ tema: theme }),
      }
    )
      .then((res) => {
        if (!res.ok) throw new Error("Error saving theme");
        setSavedTheme(theme); // Oculta el botón al "guardar"
        setShowSuccessMessage(true); // Mostrar mensajito mágico
        setTimeout(() => setShowSuccessMessage(false), 3000);
      })
      .catch((err) => {
        console.error("Error updating theme:", err);
      });
  };

  // Placeholder de filtrado de recetas
  const filteredRecipes = recipes || [];
  //construye el json para filtrar recetas
  const handleFilter = () => {

    const noFiltersSelected =
      !searchTerm.trim() &&
      selectedSeasons.length === 0 &&
      selectedAllergens.length === 0 &&
      (!useIngredientsFilter || selectedIngredients.length === 0);

    if (noFiltersSelected) {
      setPixieMessage("✨ You must select at least one magical filter before searching!");
      setTimeout(() => setPixieMessage(""), 4000);
      return;
    }

    setRecipes([]);
    const filters = {
      nombre: searchTerm,
      estaciones: selectedSeasons,
      ingredientes: selectedIngredients,
      food_restrictions: selectedAllergens,
    };

    // Ejemplo de llamada al backend (ajusta a tu estructura)
    const query = new URLSearchParams();

    if (filters.nombre) query.append("nombre", filters.nombre);
    if (filters.estaciones.length > 0) {
      filters.estaciones.forEach((est) => query.append("estaciones[]", est));
    }
    if (filters.ingredientes.length > 0) {
      filters.ingredientes.forEach((ing) =>
        query.append("ingredientes[]", ing)
      );
    }
    if (filters.food_restrictions.length > 0) {
      filters.food_restrictions.forEach((res) =>
        query.append("food_restrictions[]", res)
      );
    }

    fetch(`https://alejandramm25.iesmontenaranco.com:8000/api/recetas-filtradas?${query.toString()}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => setRecipes(data))
      .catch((err) => console.error(err));
  };

  return (
    <div className="pantry-view grid-container">
      {/* Selector o creación de despensa */}
      <div className="pantry-header">
        {pantries.length > 0 ? (
          <>
            <div className="pantry-current-wrapper">
              <h1 className="pantry-current-label">
                Current Pantry
                <img
                  src="pixie-float.png"
                  alt="Pixie"
                  className="pixie-float-icon"
                />
              </h1>
              <p className="pixie-salt-msg">
                The pixies understand you already have salt and water...
              </p>
            </div>
            <div className="pantry-controls">
              <div className="left-controls">
                <select
                  value={activePantryId}
                  onChange={(e) => {
                    const selectedId = parseInt(e.target.value);
                    setActivePantryId(selectedId);
                    sessionStorage.setItem("activePantryId", selectedId);
                  }}
                  className="pantry-selector"
                >
                  {pantries.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.nombre}
                    </option>
                  ))}
                </select>

                <button
                  className="pixie-button delete-button"
                  onClick={() => {
                    setPantryToDelete(activePantryId);
                    setShowDeleteModal(true);
                  }}
                >
                  ❌ Delete Current Pantry
                </button>
              </div>

              <div className="right-controls">
                <div className="create-pantry-form-inline">
                  <div className="pantry-input-wrapper">
                    <input
                      className="pixie-input"
                      type="text"
                      placeholder="New pantry name..."
                      maxLength={50}
                      value={newPantryName}
                      onChange={(e) => {
                        const value = e.target.value;
                        if (value.length <= 50) {
                          setNewPantryName(value);
                          setPantryError("");
                        } else {
                          setPantryError(
                            "Too long! Pixies prefer shorter names 🌸"
                          );
                        }
                      }}
                    />

                    {pantryError && (
                      <p className="pantry-error">{pantryError}</p>
                    )}
                    {successMessage && (
                      <p className="pixie-success-banner">{successMessage}</p>
                    )}
                  </div>
                  <button className="pixie-button" onClick={handleCreatePantry}>
                    🍯 Create new Pantry
                  </button>
                </div>
                <Link to={"/favorites"}>
                  <button
                    className="pixie-heart-btn"
                    title="View your favorite recipes"
                  >
                    <img
                      src="/icons/fav-heart.png"
                      alt="Favorites"
                      className="heart-icon"
                    />
                  </button>{" "}
                </Link>
              </div>
            </div>
          </>
        ) : (
          <div className="no-pantry">
            <p className="no-pantry-text">
              It looks like you don't have a pantry yet...
              <br />
              🕯️ Shall we conjure one together? 🕯️
            </p>
            <div className="pixie-conjure-wrapper">
              {!showNameInput ? (
                <button
                  className="pixie-button"
                  onClick={() => setShowNameInput(true)}
                >
                  ✨ Create Your First Pantry ✨
                </button>
              ) : (
                <div className="create-pantry-form">
                  <input
                    className="pixie-input"
                    type="text"
                    maxLength={50}
                    placeholder="Name your Pixie Pantry creation..."
                    value={newPantryName}
                    onChange={(e) => {
                      const value = e.target.value;
                      if (value.length <= 50) {
                        setNewPantryName(value);
                        setPantryError("");
                      } else {
                        setPantryError(
                          "Too long! Pixies prefer shorter names 🌸"
                        );
                      }
                    }}
                  />
                  <button className="pixie-button" onClick={handleCreatePantry}>
                    🌟 Let’s go! 🌟
                  </button>
                </div>
              )}

              <img
                src="pixie-create.png"
                alt="Pixie con cucharita mágica"
                className="pixie-conjure-img"
              />
            </div>
            {/* Aquí burbujitas directamente */}
            <div className="sparkle-container">
              {[...Array(8)].map((_, i) => (
                <span key={i} className="sparkle"></span>
              ))}
            </div>
          </div>
        )}
      </div>

      {activePantryId && (
        <>
          {/* Panel izquierdo: filtros */}
          <section className="filters-panel">
            <h2>Filters</h2>
            <div className="filter-group">
              <h3>Ingredients</h3>
              <div className="tooltip-wrapper">
                <label className="filter-label">
                  <input
                    type="checkbox"
                    checked={useIngredientsFilter}
                    onChange={() =>
                      setUseIngredientsFilter(!useIngredientsFilter)
                    }
                  />
                  <span>Filter by ingredients</span>
                </label>
                <span className="tooltip-tag">
                  ✨ Select magical ingredients from your pantry to refine your
                  recipes!
                </span>
              </div>
              <>
                <label className="filter-label">
                  <input
                    type="checkbox"
                    disabled={!useIngredientsFilter}
                    checked={selectedIngredients.length === pantry.length}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedIngredients(pantry.map((i) => i.id));
                      } else {
                        setSelectedIngredients([]);
                      }
                    }}
                  />
                  <span>Select All</span>
                </label>
              </>
            </div>

            <div className="filter-group">
              <h3>Season</h3>
              {seasonOptions.map((season) => (
                <label key={season.id} className="filter-label">
                  <input
                    type="checkbox"
                    checked={selectedSeasons.includes(season.id)}
                    onChange={() =>
                      toggle(season.id, selectedSeasons, setSelectedSeasons)
                    }
                  />
                  <span>{season.nombre}</span>
                </label>
              ))}
            </div>
            <div className="filter-group">
              <h3>Dietary Needs</h3>
              {allergenOptions.map((allergy) => (
                <label key={allergy.id} className="filter-label">
                  <input
                    type="checkbox"
                    checked={selectedAllergens.includes(allergy.id)}
                    onChange={() => toggleAlergeno(allergy.id)}
                  />
                  <span>{allergy.nombre}</span>
                </label>
              ))}
            </div>
            <div className="filter-actions" style={{ position: "relative", height: "3rem" }}>
              <button className="pixie-button" onClick={handleFilter}>
                Filter ✨
              </button>
              {pixieMessage && (
                <p className="pixie-filter-warning">{pixieMessage}</p>
              )}
            </div>
          </section>
          {/* Panel central: despensa */}
          <aside className={`pantry-panel theme-${theme}`}>
            <div className="pantry-header-top vertical-layout">
              <h2 className="pantry-title">My Enchanted Pantry</h2>

              <div className="theme-config-block">
                <label className="theme-label">Theme:</label>
                <select
                  className="theme-select"
                  value={theme}
                  onChange={(e) => setTheme(e.target.value)}
                >
                  <option value="basket">Basket</option>
                  <option value="wood">Wood</option>
                  <option value="bag">Bag</option>
                </select>

                <button
                  className="save-theme-btn"
                  onClick={saveThemeChange}
                  style={{
                    visibility: theme !== savedTheme ? "visible" : "hidden",
                  }}
                >
                  ✨ Save changes
                </button>
                {showSuccessMessage && (
                  <p className="pixie-mensaje-flotante">
                    🍲 "The pantry’s aura has embraced your new theme!"
                  </p>
                )}
              </div>
            </div>
            {/* Sugerencias */}
            <input
              className="pantry-search"
              type="text"
              placeholder="Type here your ingredient..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            {suggestions.length > 0 && (
              <ul className="suggestions-list">
                {suggestions.map((item) => (
                  <li
                    key={item}
                    className="suggestion-item"
                    onClick={() => addIngredient(item)}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            )}
            {/* Lista actual */}
            <div className="ingredient-grid">
              {pantry.map((item) => (
                <div key={item.id} className="ingredient-card">
                  {useIngredientsFilter && (
                    <input
                      type="checkbox"
                      className="ingredient-filter-checkbox"
                      checked={selectedIngredients.includes(item.id)}
                      onChange={() =>
                        toggle(
                          item.id,
                          selectedIngredients,
                          setSelectedIngredients
                        )
                      }
                    />
                  )}
                  <img
                    src={`https://alejandramm25.iesmontenaranco.com:8000/imagenes/ingredientes/${item.imagen}`}
                    alt={item.nombre}
                    className="ingredient-img"
                  />
                  <div className="ingredient-name">{item.nombre}</div>
                  <button
                    className="remove-btn"
                    onClick={() => removeIngredient(item.nombre)}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </aside>

          {/* Panel derecho: recetas */}
          <main className="recipes-panel">
            <h2>Recipes</h2>
            {filteredRecipes.length > 0 ? (
              <div className="recipes-grid">
                {filteredRecipes.map((receta) => (
                  <RecipeCard key={receta.id} receta={receta} />
                ))}
              </div>
            ) : (
              <p>Hmm... the Pixies couldn't find any recipe with those wishes. Try a different combination!.</p>
            )}
          </main>
        </>
      )}
      {showDeleteModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <img src="pixie-sad.png" alt="Sad pixie" className="modal-pixie" />
            <p className="modal-text">
              The pantry’s spellbook will be closed forever, and its ingredients
              lost to time...💔 Are you sure you want to delete this pantry?
            </p>
            <div className="modal-buttons">
              <button
                className="pixie-button"
                onClick={() => {
                  handleDeletePantry(pantryToDelete);
                  setShowDeleteModal(false);
                }}
              >
                ✅ Yes, delete it
              </button>
              <button
                className="pixie-button cancel"
                onClick={() => setShowDeleteModal(false)}
              >
                ❌ Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
