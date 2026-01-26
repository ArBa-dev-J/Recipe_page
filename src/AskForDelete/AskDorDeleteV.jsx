function AskForDeleteV({clickCloseV, deleteDataV}) {
    return (
        <>
            <section className="flex flex-col absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-black p-50 z-10">
                <h1 className="text-white font-bold text-[1.2rem]">Do you really want do delete this recipe?</h1>
                <div className="flex justify-between pt-5">
                    <div>
                        <button type="button" onClick={deleteDataV} className="bg-red-700 p-5">Yes</button>
                    </div>
                    <div>
                        <button type="button" onClick={(clickCloseV)} className="bg-white p-5">No</button>
                    </div>
                </div>
            </section>
        </>
    );
}

export default AskForDeleteV;