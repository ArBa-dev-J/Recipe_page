

function SearchRecipe() {
  return (
    <>
      <section className="flex justify-center pt-5">
        <form>
          <input
            type="text"
            placeholder="Search for food..."
            className="border  rounded-[5px] text-center text-amber-50 bg-gradient-to-r from-zinc-500 to-gray-900 pr-20 pl-20  pb-1 pt-1"
          />
        </form>
      </section>
    </>
  );
}

export default SearchRecipe;
