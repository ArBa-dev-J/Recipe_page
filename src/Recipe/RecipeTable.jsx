

function RecipePage({ recipe }) {


    return (
        <>
            <div className="bg-no-repeat bg-cover bg-center rounded-[10px] min-w-[378px] h-[200px] break-all " style={{ backgroundImage: `url(${recipe.img})` }}>
                <div className="text-center relative top-30">
                    <p className="text-white font-bold text-[1.5rem]">{recipe.title}</p>
                </div>
            </div>
        </>
    );
}

export default RecipePage;