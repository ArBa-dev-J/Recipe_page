import RecipePage from "./RecipeTable";


function RecipeList({ recipe }) {

    console.log(recipe);
    return (
        <>
            <section>
                <h1 className="p-10 font-bold text-[2rem]">Popular</h1>
                <div className="flex justify-between overflow-scroll pl-5 pr-5">
                    {recipe.map((recipe) => (
                        <RecipePage key={recipe.id} recipe={recipe} />
                    ))}
                </div>
                <h1 className="p-10 font-bold text-[2rem]">Veggie Options</h1>
                <div className="flex justify-between overflow-scroll pl-5 pr-5">
                    {recipe.map((recipe) => (
                        <RecipePage key={recipe.id} recipe={recipe} />
                    ))}
                </div>
            </section>
        </>
    );
}

export default RecipeList;