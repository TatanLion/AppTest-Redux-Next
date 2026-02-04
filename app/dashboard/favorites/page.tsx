import { FavoritePokemons } from "@/pokemons/components/FavoritePokemons";

export const metadata = {
  title: 'Pokémons Favoritos',
  description: 'Listado de pokémons favoritos usando Redux Toolkit',
}

export default function PokemonsPage() {

  return (
    <div className="flex flex-col w-11/12 mx-auto mt-4">

      <span className="text-5xl my-2 ">Pokémons Favoritos <small className="text-blue-500">Global State</small></span>

      <FavoritePokemons />

    </div>
  )
}