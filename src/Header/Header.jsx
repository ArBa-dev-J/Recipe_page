import { useState } from "react";
import RecipeAddForm from "../RecipeAddForm/RecipeAddForm";


function Header({fetchData}) {
  // OPEN OR CLOSE FORM
  const [isOpen, setIsOpen] = useState(false);

  const clickOpen = () => {
    setIsOpen(true);
  }

  const clickClose = () => {
    setIsOpen(false);
  }

  return (
    <>
      <header className="flex justify-between items-baseline-last bg-black pb-2 pt-2 pr-5 pl-2" >
        <div className="after:content-[url('../src/assets/spoon.png')]  relative after:absolute
    after:left-22 after:top-1">
          <h1 className="text-amber-50 font-display">All Recipes</h1>
        </div>
        <div>
          <button type="button" className="bg-amber-500 pt-2 pb-2 pr-5 pl-5">
            <span className="text-amber-50" onClick={clickOpen}>Add recipe</span>
          </button>
        </div>
      </header>
      {isOpen ? <RecipeAddForm clickClose={clickClose} fetchData={fetchData}/> : null}
    </>
  );
}

export default Header;
