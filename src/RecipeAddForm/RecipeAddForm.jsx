import { useForm } from "react-hook-form";
import x from "../assets/letter-x.png";


function RecipeAddForm({ clickClose, fetchData }) {
    // REGISTER DATA 
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = async (data) => {
        try {
            const requestOptions = {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            };

            const response = await fetch(
                "http://localhost:3000/recipes",
                requestOptions
            );
            if (response.ok) {
                clickClose();
                fetchData();
            } else {
                throw new Error("Error");
            }
        } catch (error) {
            alert(error.message);
        }
    };


return (
    <>
        <section className=" absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-black p-50 z-10">
            <div className="text-right">
                <button type="button" onClick={clickClose}><img src={x} alt="x" className="pb-10" /></button>
            </div>
            <form className="flex flex-col items-center gap-10" onSubmit={handleSubmit(onSubmit)}>
                <div>
                    <label className="text-white block text-center">Recipe title</label>
                    <input type="text" {...register("title", { required: true })} className="bg-white" />
                    {errors.title && (
                        <span className="text-red-700 block text-center">Title is required</span>
                    )}
                </div>
                <div>
                    <label className="text-white block text-center">Image Url</label>
                    <input type="text"  {...register("img", {required: true})} className="bg-white" />
                {errors.img && (
                        <span className="text-red-700 block text-center">Img url required</span>
                    )}
                </div>
                <div className="flex flex-col items-center">
                    <label className="text-white block text-center">Is this recipe vegetarian</label>
                    <div>
                        <input type="checkbox"  {...register("isVegetarian")} value={true} />
                        <label className="text-white"> Yes</label>
                    </div>
                </div>
                <div>
                    <input type="checkbox" value="american" {...register("type")} />
                    <label className="text-white pr-6">American food</label>
                    <input type="checkbox" value="italian" {...register("type")} />
                    <label className="text-white pr-6">Italian food</label>
                    <input type="checkbox" value="thai" {...register("type")} />
                    <label className="text-white pr-6">Thai food</label>
                    <input type="checkbox" value="chinese" {...register("type")} />
                    <label className="text-white pr-6">Chinese food</label>
                </div>
                <div>
                    <label className="text-white block text-center">Recipe text</label>
                    <textarea type="text" {...register("recipe", { required: true })} className="bg-white h-[200px] w-[600px] text-left break-keep" />
                    {errors.recipe && (
                        <span className="text-red-700 block text-center">Recipe required</span>
                    )}
                </div>
                <div>
                    <input type="submit" value="Submit" className=" bg-amber-600 text-white p-2 pr-5 pl-5" />
                </div>
            </form>
        </section>
    </>
);
}

export default RecipeAddForm;