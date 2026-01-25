import test from "../assets/test.jpg";
function RecipePage() {
    return (
        <>
            <section className="flex">
                <figure className="p-10">
                    <h2 className="text-center pb-2 font-bold text-[2rem]">Insert Recipe title here</h2>
                    <img src={test} alt="test" className="h-[500px]" />
                </figure>
                <div className="pt-11">
                    <h1 className="font-bold text-[1.7rem]">Recipe</h1>
                    <p className="pr-9">Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Voluptas iste aut atque, sunt illo quae incidunt ex officiis
                        aliquam dicta nesciunt tempore sit. Eveniet impedit suscipit
                        magnam accusantium exercitationem? Dignissimos.
                    </p>
                </div>
            </section>
        </>
    );
}

export default RecipePage;