import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type Categoria from "../../../models/Categoria";
import type Produto from "../../../models/Produto";
import { atualizar, cadastrar, listar } from "../../../services/Service";
import { ClipLoader } from "react-spinners";

function FormProduto() {

  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [categorias, setCategorias] = useState<Categoria[]>([]);
  
  const [categoria, setCategoria] = useState<Categoria>({
    id: 0,
    departamento: "",
  });
  
  const[produto, setProduto] = useState<Produto>({} as Produto);

  const { id } = useParams<{ id: string }>()

  async function buscarProdutoPorId(id: string){
   
      try{
        await listar(`/produtos/${id}`, setProduto)
      }catch{
        alert('Erro ao listar produto!')
      }
    }

    async function buscarCategoriaPorId(id: string){
   
      try{
        await listar(`/categorias/${id}`, setCategoria)
      }catch{
        alert('Erro ao listar categoria!')
      }
    }

    async function buscarCategorias(){
   
      try{
        await listar(`/categorias`, setCategorias)
      }catch{
        alert('Erro ao listar todas as categorias!')
      }
    }

    useEffect(() => {
      buscarCategorias()

      if(id !== undefined){
        buscarProdutoPorId(id)
      }
    }, [id])

    useEffect(() => {
      setProduto({
        ...produto,
        categoria: categoria,
      })
    }, [categoria])
    
    function atualizarEstado(e: ChangeEvent<HTMLInputElement>){

      const { type, value, name } = e.target;
      let valor: string | number = value;

      // Remover zeros a esquerda e converter o texto para float
      if(["number", "range"].includes(type) || (!isNaN(Number(value)) && value !== "")){
        const valorSemZeros = value.replace(/^0+(?!$)/, "") || "0"
        valor = parseFloat(Number(valorSemZeros).toFixed(2))
      }

      setProduto({
        ...produto,
        [name]: valor,
        categoria: categoria,
      })
    }

    async function gerarNovoProduto(e: FormEvent<HTMLFormElement>){
      e.preventDefault();
      setIsLoading(true);

      if(id !== undefined){
        // Atualização
        try{
          await atualizar('/produtos', produto, setProduto);
          alert("Produto foi atualizado com sucesso!")
        }catch{
          alert("Erro ao atualizar produto")
        }
      }else{
        // Cadastro
        try{
          await cadastrar('/produtos', produto, setProduto);
          alert("Produto foi cadastrado com sucesso!")
        }catch{
          alert("Erro ao cadastrar produto")
        }
      }

      setIsLoading(false);
      retornar();
    }

    function retornar(){
      navigate('/produtos');
    }

    console.log(JSON.stringify(produto))

  return (
    <div
      className="container flex flex-col items-center justify-start mx-auto bg-slate-100 min-h-[70vh]
        px-4 py-12"
    >
      <h1 className="mb-8 text-3xl font-semibold text-center md:text-4xl text-slate-800">
        {id === undefined ? 'Cadastrar Produto' : 'Editar Produto'}
      </h1>

      <form
        className="flex flex-col w-full max-w-xl gap-4 p-4 bg-white border shadow-sm rounded-xl border-slate-200"
        onSubmit={gerarNovoProduto}
      >
        {/* Nome */}
        <div className="flex flex-col gap-2">
          <label htmlFor="nome" className="font-medium text-slate-800">
            Nome do Produto
          </label>
          <input
            type="text"
            placeholder="Nome do produto"
            name="nome"
            id="nome"
            required
            className="p-2 text-base bg-white border rounded-lg border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-400"
            value={produto.nome}
            onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)}
          />
        </div>

		<div className="flex gap-4">

		{/* Tamanho */}
        <div className="flex flex-col gap-2 w-1/2">
          <label htmlFor="tamanho" className="font-medium text-slate-800">
            Tamanho do Produto
          </label>
          <input
            type="text"
            placeholder="Tamanho do produto (P M | 36 40)"
            name="tamanho"
            id="tamanho"
            className="p-2 text-base bg-white border rounded-lg border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-400"
            value={produto.tamanho}
            onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)}
          />
        </div>

        {/* Preço */}
        <div className="flex flex-col gap-2 w-1/2">
          <label htmlFor="preco" className="font-medium text-slate-800">
            Preço do Produto
          </label>
          <input
            type="number"
            step="0.01"
            placeholder="Preço do produto"
            name="preco"
            id="preco"
            required
            className="p-2 text-base bg-white border rounded-lg border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-400"
            value={produto.preco ? produto.preco.toFixed(2) : 0.00}
            onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)}
          />
        </div>

		</div>

        {/* Foto */}
        <div className="flex flex-col gap-2">
          <label htmlFor="foto" className="font-medium text-slate-800">
            Foto do Produto
          </label>
          <input
            type="text"
            placeholder="Link da foto do produto"
            name="foto"
            id="foto"
            required
            className="p-2 text-base bg-white border rounded-lg border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-400"
            value={produto.foto}
            onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)}
          />
        </div>

        {/* Categoria */}
        <div className="flex flex-col gap-2">
          <label htmlFor="categoria" className="font-medium text-slate-800">
            Categoria do Produto
          </label>

          <select
            name="categoria"
            id="categoria"
            className="p-2 text-base bg-white border rounded-lg border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-400"
            value={categoria.id !== 0 ? categoria.id : ""}
            onChange={(e) => buscarCategoriaPorId(e.currentTarget.value)}
          >
            <option value="" disabled>
              Selecione uma Categoria
            </option>
            {categorias.map((categoria) => (
							<option key={categoria.id} value={categoria.id}>
								{categoria.departamento}
							</option>
						))}
          </select>
        </div>

        {/* Botão */}
        <button
          className="flex items-center justify-center w-full py-2 mt-2 text-base font-semibold text-white transition rounded-lg bg-rose-400 hover:bg-rose-500"
          type="submit"
        >
            {isLoading ? (
						<ClipLoader color="#ffffff" size={24} />
					) : (
						<span>{id === undefined ? "Cadastrar" : "Atualizar"}</span>
					)}
        </button>
      </form>
    </div>
  )
}

export default FormProduto
