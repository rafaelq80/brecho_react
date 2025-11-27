import { FacebookLogoIcon, InstagramLogoIcon, LinkedinLogoIcon } from "@phosphor-icons/react"

function Footer() {
	let data = new Date().getFullYear()

	return (
		<div className="flex justify-center bg-slate-50 text-slate-700 border-t border-slate-200">
			<div className="container flex flex-col items-center py-6">

				<p className="text-lg font-medium">
					Projeto Brechó | Generation Brasil - {data}
				</p>

				<p className="text-sm text-slate-500 mb-3">Acompanhe nossas redes sociais</p>

				<div className="flex gap-4">
					<a href="#" target="_blank" className="hover:text-rose-400 transition cursor-pointer">
						<LinkedinLogoIcon size={32} weight="bold"  />
					</a>
					
					<a href="#" target="_blank" className="hover:text-rose-400 transition cursor-pointer">
						<InstagramLogoIcon size={32} weight="bold" className="hover:text-rose-400 transition" />
					</a>

					<a href="#" target="_blank" className="hover:text-rose-400 transition cursor-pointer">
						<FacebookLogoIcon size={32} weight="bold" className="hover:text-rose-400 transition" />
					</a>
				</div>

			</div>
		</div>
	)
}

export default Footer
