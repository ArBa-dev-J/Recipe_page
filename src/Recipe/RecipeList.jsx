import RecipePage from "./RecipeTable";
import RecipePageVeggie from "./RecipeListVeggie";


function RecipeList({ recipe, fetchData }) {

    return (
        <>
            <section>
                <h1 className="p-10 font-bold text-[2rem]">Popular</h1>
                <div className="flex gap-4 overflow-y-auto whitespace-nowrap w-[479] m-auto pl-5 pr-5 h-[50]">
                    {recipe.map((recipe) => (
                        <RecipePage key={recipe.id} recipe={recipe} fetchData={fetchData} />
                    ))}
                </div>
                <h1 className="p-10 font-bold text-[2rem]">Veggie Options</h1>
                <div className="flex gap-4 overflow-y-auto whitespace-nowrap w-[479] m-auto pl-5 pr-5 h-[50]">
                    {recipe
                        .filter((r) => r.isVegetarian)
                        .map((vRecipe) => (
                            <RecipePageVeggie vFilter={vRecipe} key={vRecipe.id} fetchData={fetchData}/>
                        ))}
                </div>
            </section>
        </>
    );
}

export default RecipeList;