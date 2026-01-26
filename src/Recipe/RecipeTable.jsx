import greyX from "../assets/x-button.png";
import AskForDelete from "../AskForDelete/AskForDelete";
import { useState } from "react";

function RecipePage({ recipe, fetchData }) {
    // For closing and opening delete form
    const [isOpen, setIsOpen] = useState(false);

    const clickOpen = () => {
        setIsOpen(true);
    }

    const clickClose = () => {
        setIsOpen(false);
    }

    //DELETE RECIPE

    const deleteData = async (id) => {
        try {
            const requestOptions = {
                method: "DELETE",
            };

            const response = await fetch(
                "http://localhost:3000/recipes/" + id,
                requestOptions,
            );
            if (response.ok) {
                console.log("data deleted");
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
            <div className="bg-no-repeat bg-cover bg-center rounded-[10px] min-w-[378px] h-[200px] break-all " style={{ backgroundImage: `url(${recipe.img})` }}>
                <div className="text-center relative top-30">
                    <p className="text-white font-bold text-[1.5rem]">{recipe.title}</p>
                </div>
                <div className="text-right pr-2 relative bottom-5">
                    <button type="button" onClick={clickOpen} className="bg-black p-2 rounded-[5px]"><img src={greyX} alt="x" /></button>
                </div>
            </div>
            {isOpen ? <AskForDelete clickClose={clickClose}  deleteData={() => deleteData(recipe.id)}/> : null}
        </>
    );
}

export default RecipePage;