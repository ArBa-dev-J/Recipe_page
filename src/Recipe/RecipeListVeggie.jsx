function RecipePageVeggie({ vFilter }) {


    return (
        <>
            <div className="bg-no-repeat bg-cover bg-center rounded-[10px]  min-w-[378px] h-[200px] break-all pl-5 pr-5" style={{ backgroundImage: `url(${vFilter.img})` }}>
                <div className="text-center relative top-30">
                    <p className="text-white font-bold text-[1.5rem]">{vFilter.title}</p>
                </div>
            </div>
        </>
    );
}

export default RecipePageVeggie;

