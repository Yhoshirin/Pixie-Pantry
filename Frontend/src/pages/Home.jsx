import Hero from "../components/Hero";
import RecipeColumn from "../components/RecipeColumn";

export default function Home() {
  return (
    <>
      <Hero />
      <div className="columns">
        <RecipeColumn title="Most Favourite Recipes" icon="/icons/favorite.png" endpoint="recetas/favoritas" />
        <RecipeColumn className="small-column" title="Today's Recipe" icon="/icons/sun-icon.png"  endpoint="recetas/receta-del-dia" />
        <RecipeColumn title="Suggested Recipes" icon="/icons/leaf.png" endpoint="recetas/temporada" />
      </div>
    </>
  );
}
