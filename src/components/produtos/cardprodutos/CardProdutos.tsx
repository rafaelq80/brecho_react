import { PencilIcon, TrashIcon } from '@phosphor-icons/react'
import { Link } from 'react-router-dom'


function CardProdutos() {
	return (
		<div className="flex flex-col justify-between overflow-hidden bg-slate-50 rounded-lg border border-slate-200 hover:border-rose-400 transition-all duration-300 hover:shadow-lg">
			<div className="flex items-end justify-end pt-3 pr-3 gap-2">
				<Link to=''>
					<PencilIcon
						size={22}
						className="text-slate-400 hover:text-emerald-600 transition-colors"
						weight="regular"
					/>
				</Link>

				<Link to=''>
					<TrashIcon
						size={22}
						className="text-slate-400 hover:text-rose-400 transition-colors"
						weight="regular"
					/>
				</Link>
			</div>

			<div className="py-6 px-4">
				<div className="bg-slate-100 rounded-lg p-4 mb-4">
					<img
						src="https://ik.imagekit.io/vzr6ryejm/brecho/produtos/04.png"
						className="mx-auto h-44 max-w-75 object-contain"
						alt="Foto do produto"
					/>
				</div>

				<div className="space-y-2">
					<p className="text-sm text-slate-600 text-center tracking-wide uppercase font-light">
						Nome do Produto
					</p>
					<h3 className="text-2xl font-semibold text-slate-800 text-center">
						Preço do Produto
					</h3>
					<h4 className="text-base text-slate-800 text-center">
						Tamanho do Produto
					</h4>
					<div className="flex items-center justify-center gap-2">
						<span className="text-xs text-slate-500 uppercase tracking-wider">
							Categoria do Produto
						</span>
						<span className="w-1 h-1 bg-amber-500 rounded-full"></span>
					</div>
				</div>
			</div>

			<div className="flex flex-wrap">
				<button
					className="flex items-center justify-center w-full py-3 text-slate-50 text-sm font-medium tracking-wide uppercase bg-rose-400 hover:bg-rose-500 transition-colors duration-300"
					onClick={() => alert('Função em Desenvolvimento!')}
				>
					Adicionar ao Carrinho
				</button>
			</div>
		</div>
	)
}

export default CardProdutos