
function FormCategoria() {

  
  return (
    <div className="container flex flex-col items-center justify-start px-4 pt-6 mx-auto bg-slate-100 min-h-[70vh]">
      <h1 className="my-8 text-3xl font-semibold text-slate-800 md:text-4xl">
        Cadastrar Categoria
      </h1>

      <form
        className="flex flex-col w-full max-w-lg gap-4 p-4 bg-white border rounded-xl shadow-sm border-slate-200"

      >
        <div className="flex flex-col gap-2">
          <label htmlFor="departamento" className="text-slate-800 font-medium">Categoria</label>

          <input
            type="text"
            placeholder="Categoria"
            id="departamento"
            name="departamento"
            required
            className="p-2 text-base border rounded-lg border-slate-300 focus:ring-2 focus:ring-rose-400 focus:outline-none"
          />
        </div>

        <button
          className="flex justify-center w-full py-2 mt-2 text-base font-semibold rounded-lg
            text-white bg-rose-400 hover:bg-rose-500 transition"
          type="submit"
        >
          Cadastrar
        </button>
      </form>
    </div>
  );
}

export default FormCategoria;
