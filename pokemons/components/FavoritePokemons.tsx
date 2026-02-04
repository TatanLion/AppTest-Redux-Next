"use client";
import { useMemo } from "react";
import { useAppSelector } from "@/store";
import { PokemonGrid } from "./PokemonGrid";
import { IoHeartOutline } from "react-icons/io5";

export const FavoritePokemons = () => {

    const favoritesMap = useAppSelector(state => state.pokemons.favorites);
    // useMemo para evitar recalculos innecesarios cuando el estado cambia pero no los favoritos
    const favoritePokemons = useMemo(() => 
        Object.values(favoritesMap), 
    [favoritesMap]);

    return (
        <>
            {favoritePokemons.length === 0
                ? <NoFavorites />
                : <PokemonGrid pokemons={favoritePokemons} />
            }
        </>
    )
}


export const NoFavorites = () => {
    return (
        <div className="flex flex-col justify-center items-center">
            <IoHeartOutline size={100} className="text-red-500 my-4" />
            <span className="text-2xl mb-2">No hay pokémons favoritos</span>
        </div>
    )
}