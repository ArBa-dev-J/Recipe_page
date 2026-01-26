import Header from "./Header/Header";
import SearchRecipe from "./SearchRecipe/SearchRecipe";
import RecipeList from "./Recipe/RecipeList";
import { useState, useEffect } from "react";



function App() {
  // GET RECIPES
  const [recipe, setRecipe] = useState([]);
  const [error, setError] = useState("");

  const fetchData = async () => {
    try {
      const response = await fetch("http://localhost:3000/recipes");
      const results = await response.json();
      setRecipe(results);
    } catch (error) {
      setError(error.messsage);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <Header fetchData={fetchData}/>
      <SearchRecipe />
      <div className="text-center pt-10 text-red-600 font-bold">{error}</div>
      <RecipeList recipe={recipe} fetchData={fetchData}  />
    </>
  );
}

export default App;
