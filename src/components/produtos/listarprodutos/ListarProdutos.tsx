import { useEffect, useState } from "react"
import type Produto from "../../../models/Produto"
import CardProdutos from "../cardprodutos/CardProdutos"
import { listar } from "../../../services/Service";
import { SyncLoader } from "react-spinners";

function ListarProdutos() {

	const [produtos, setProdutos] = useState<Produto[]>([]);
	const [isLoading, setIsLoading] = useState<boolean>(false);

	async function buscarProdutos(){

		setIsLoading(true);

		try{
			await listar('/produtos', setProdutos)
		}catch{
			alert('Erro ao listar todos os produtos!')
		}finally{
			setIsLoading(false);
		}
	}
 
	useEffect(() => {
		buscarProdutos();
	}, [produtos.length])

  return (
	<>

 		{
            isLoading && (
                <div className="flex justify-center w-full h-full py-8 bg-slate-100">
                    <SyncLoader
                        color="#f43f5e"
        	            size={32}
                    />
                </div>
            )
        }

	  <div className="flex justify-center w-full bg-slate-100 min-h-[70vh] overflow-x-hidden">
		<div className="box-border w-full px-4 py-4 mt-8 max-w-8xl sm:px-6 md:px-8 lg:px-12 md:py-6">

			{
                    (!isLoading && produtos.length === 0) &&(
                	<span className="text-3xl text-center my-8">
                        Nenhum Produto foi encontrado!
                    </span>
                )
            }

		  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-6 pb-4">
			  {
					produtos.map((produto) => (
						<CardProdutos key={produto.id} produto={produto}/>
					))

			  }
			  

		  </div>
		</div>
	  </div>
	</>
  )
}

export default ListarProdutos
