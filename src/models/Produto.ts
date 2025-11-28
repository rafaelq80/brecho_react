import type Categoria from "./Categoria";

export default interface Produto{
    id: number;
    nome: string;
    tamanho: string;
    preco: number;
    foto: string;
    categoria: Categoria | null;
}