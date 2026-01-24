

function RecipePage({ recipe }) {

    console.log(recipe);
    return (
        <>
            <div className="bg-no-repeat bg-cover bg-center rounded-[10px] w-[20%] h-[200px] break-all pl-5 pr-5" style={{ backgroundImage: `url(${recipe.img})` }}>
                <div className="text-center relative top-30">
                    <p className="text-white font-bold text-[1.5rem]">{recipe.title}</p>
                </div>
            </div>
        </>
    );
}

export default RecipePage;