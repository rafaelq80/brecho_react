
function DeletarCategoria() {
	return (
		<div className="container w-full min-h-[70vh] px-4 pt-6 mx-auto bg-slate-100 flex justify-center">
			<div className="w-md flex flex-col  overflow-hidden justify-start">
				<h1 className="py-4 text-3xl font-semibold text-center text-slate-800 md:text-4xl">
					Deletar Categoria
				</h1>

				<p className="mb-4 text-base font-medium text-center text-slate-700 md:text-lg">
					Tem certeza que deseja deletar a categoria abaixo?
				</p>

				<div className="flex flex-col overflow-hidden border rounded-2xl border-slate-200 shadow-sm">
					<header className="py-3 px-6 bg-rose-100 text-slate-800 font-semibold text-2xl">
                        Categoria
					</header>

					<p className="p-4 text-xl text-slate-800 bg-white md:p-8 md:text-3xl">
						Categoria
					</p>

					<div className="flex flex-row">
						<button className="w-full bg-rose-400 hover:bg-rose-500 text-white py-2 flex items-center justify-center transition">
							Não
						</button>

						<button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-2 flex items-center justify-center transition">
							Sim
						</button>
					</div>
				</div>
			</div>
		</div>
	)
}

export default DeletarCategoria
