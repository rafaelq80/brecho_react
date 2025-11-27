import ListarProdutos from "../../components/produtos/listarprodutos/ListarProdutos"
import ModalProduto from "../../components/produtos/modalprodutos/ModalProduto"

function Home() {
	return (
		<>
			<div className="bg-slate-200 flex justify-center min-h-[70vh]">
				<div className="container grid grid-cols-2 text-slate-800">

					<div className="flex flex-col gap-4 items-center justify-center py-10">
						<h2 className="text-5xl font-semibold">
							Seja Bem Vinde!
						</h2>

						<p className="text-xl text-slate-600">
							Sustentável por essência, elegante por natureza.
						</p>

						<div className="flex justify-around gap-4">
							<ModalProduto />
						</div>
					</div>

					<div className="flex justify-center">
						<img
							src="https://ik.imagekit.io/vzr6ryejm/brecho/home_02.png"
							alt="Imagem Página Home"
							className="w-2/3 m-12"
						/>
					</div>

				</div>
			</div>

			<ListarProdutos />
		</>
	)
}

export default Home
