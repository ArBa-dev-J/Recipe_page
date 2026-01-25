import greyX from "../assets/x-button.png";

function RecipePage({ recipe }) {


    return (
        <>
            <div className="bg-no-repeat bg-cover bg-center rounded-[10px] min-w-[378px] h-[200px] break-all " style={{ backgroundImage: `url(${recipe.img})` }}>
                <div className="text-center relative top-30">
                    <p className="text-white font-bold text-[1.5rem]">{recipe.title}</p>
                </div>
                <div className="text-right pr-2 relative bottom-5">
                <button type="button" className="bg-black p-2 rounded-[5px]"><img src={greyX} alt="x" /></button>
                </div>
            </div>
        </>
    );
}

export default RecipePage;