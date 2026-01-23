function Header() {
  return (
    <>
      <header className="flex justify-between items-baseline-last bg-black pb-2 pt-2 pr-5 pl-2" >
        <div>
          <h1 className="text-amber-50 font-displaygit">All Recipes</h1>
        </div>
        <div>
          <button type="button" className="bg-amber-500 pt-2 pb-2 pr-5 pl-5">
            <span className="text-amber-50">Add recipe</span>
          </button>
        </div>
      </header>
    </>
  );
}

export default Header;
