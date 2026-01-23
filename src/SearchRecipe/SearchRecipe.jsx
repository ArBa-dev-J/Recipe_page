import pizza from "../assets/food.png";
import pasta from "../assets/pasta.png";
import thai from "../assets/thai.png";
import chinese from "../assets/chinese.png";


function SearchRecipe() {
  return (
    <>
      <section className="flex justify-center pt-5">
        <form>
          <input
            type="text"
            placeholder="Search for food..."
            className="border  rounded-[5px] text-center text-amber-50 bg-gradient-to-r from-zinc-500 to-gray-900 pr-23 pl-23  pb-1 pt-1"
          />
          <div className="flex gap-1 pt-15">
            <button type="button" className="block border rounded-[50%] bg-black text-white w-[90px] h-[90px]"><img src={pizza} alt="pizza" className="relative bg-white rounded-[50%] p-1 left-1/2 transform -translate-x-1/2" /><p>American</p></button>
            <button type="button" className="block border rounded-[50%] bg-black text-white w-[90px] h-[90px]"><img src={pasta} alt="Pasta" className="relative bg-white rounded-[50%] p-1 left-1/2 transform -translate-x-1/2" /><p>Italian</p></button>
            <button type="button" className="block border rounded-[50%] bg-black text-white w-[90px] h-[90px]"><img src={thai} alt="Thai" className="relative  bg-white rounded-[50%] p-1 left-1/2 transform -translate-x-1/2" /><p>Thai</p></button>
            <button type="button" className="block border rounded-[50%] bg-black text-white w-[90px] h-[90px]"><img src={chinese} alt="chinese" className="relative  bg-white rounded-[50%] p-1 left-1/2 transform -translate-x-1/2" /><p>Chinese</p></button>
          </div>
        </form>
      </section>
    </>
  );
}

export default SearchRecipe;
