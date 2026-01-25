function RecipePageHeader() {
  return (
    <>
      <header className="flex justify-between items-baseline-last bg-black pb-2 pt-2 pr-5 pl-2" >
        <div className="after:content-[url('../src/assets/spoon.png')]  relative after:absolute
    after:left-22 after:top-1">
          <h1 className="text-amber-50 font-display">All Recipes</h1>
        </div>
      </header>
    </>
  );
}

export default RecipePageHeader;