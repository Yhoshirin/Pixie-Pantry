import { useEffect, useState } from "react";
import "../styles/allrecipes.css";
import RecipeCard from "../components/RecipeCard";

export default function AllRecipes() {
  const [recipes, setRecipes] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const recipesPerPage = 6;

  useEffect(() => {
    const url = `https://alejandramm25.iesmontenaranco.com:8000/api/recetas?page=${currentPage}&limit=${recipesPerPage}&search=${searchTerm}`;

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setRecipes(data.data);
        setTotalPages(data.last_page);
      })
      .catch((err) => console.error(err));
  }, [currentPage, searchTerm]);

  // Reset a página 1 al cambiar la búsqueda
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  //Reset al cambiar de página. 
  useEffect(() => {
  window.scrollTo({ top: 0, behavior: "smooth" });
}, [currentPage]);


  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  return (
    <section className="all-recipes">
      <h2 className="recipes-title">All Recipes  <img
        src="/icons/recetas.png"
        alt="Scroll icon"
        className="scroll-icon"
      /></h2>
      <input
        type="text"
        className="search-input"
        placeholder="Search by name..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className="recipe-list">
        {recipes.length === 0 && (
          <div className="no-recipes-message">
            <img
              src="/pixie_cooking.png"
              alt="Pixie cooking"
              className="pixie-icon"
            />
            <p>
              <strong>Oops!</strong> No match found. Pixie is working on more
              recipes for your pantry... 🍲
            </p>
          </div>
        )}

        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} receta={recipe} />
        ))}
      </div>

      <div className="pagination">
        <button
          onClick={handlePrev}
          disabled={currentPage === 1}
          className="page-btn"
        >
          <img
            src="icons/flecha_izq.png"
            alt="Anterior"
            className="arrow-icon"
          />
        </button>

        {[...Array(totalPages)].map((_, index) => {
          const page = index + 1;
          return (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`page-number-btn ${currentPage === page ? "active" : ""
                }`}
            >
              {page}
            </button>
          );
        })}

        <button
          onClick={handleNext}
          disabled={currentPage === totalPages}
          className="page-btn"
        >
          <img
            src="icons/flecha_derecha.png"
            alt="Siguiente"
            className="arrow-icon"
          />
        </button>
      </div>
    </section>
  );
}
