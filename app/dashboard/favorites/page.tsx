import { PokemonGrid } from "@/pokemons/components/PokemonGrid";


export default async function PokemonsPage() {

  return (
    <div className="flex flex-col w-11/12 mx-auto mt-4">

      <span className="text-5xl my-2 ">Pokémons Favoritos <small className="text-blue-500">Global State</small></span>

      {/* <PokemonGrid pokemons={pokemons} /> */}

    </div>
  )
}
