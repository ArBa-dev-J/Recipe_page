import greyX from "../assets/x-button.png";
import { useState } from "react";
import AskForDeleteV from "../AskForDelete/AskDorDeleteV";


function RecipePageVeggie({ vFilter, fetchData }) {
    // For closing and opening delete form
    const [isOpen, setIsOpen] = useState(false);

    const clickOpenV = () => {
        setIsOpen(true);
    }

    const clickCloseV = () => {
        setIsOpen(false);
    }

    //DELETE RECIPE

    const deleteDataV = async (id) => {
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
                clickCloseV();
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
            <div className="bg-no-repeat bg-cover bg-center rounded-[10px]  min-w-[378px] h-[200px] break-all pl-5 pr-5" style={{ backgroundImage: `url(${vFilter.img})` }}>
                <div className="text-center relative top-30">
                    <p className="text-white font-bold text-[1.5rem]">{vFilter.title}</p>
                </div>
                <div className="text-right pr-2 relative bottom-5">
                    <button type="button" onClick={clickOpenV} className="bg-black p-2 rounded-[5px]"><img src={greyX} alt="x" /></button>
                </div>
            </div>
            {isOpen ? <AskForDeleteV clickCloseV={clickCloseV} deleteDataV={() => deleteDataV(vFilter.id)} /> : null}
        </>
    );
}

export default RecipePageVeggie;

