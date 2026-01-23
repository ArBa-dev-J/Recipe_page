import RecipePage from "./RecipeTable";


function RecipeList() {
    return (
        <>
            <section>
                <h1 className="p-10 font-bold text-[2rem]">Popular</h1>
                <div className="flex justify-between overflow-scroll pl-5">
                    <RecipePage />
                </div>
                <h1 className="p-10 font-bold text-[2rem]">Veggie Options</h1>
                <div className="flex justify-between overflow-scroll pl-5">
                    <RecipePage />
                </div>
            </section>
        </>
    );
}

export default RecipeList;