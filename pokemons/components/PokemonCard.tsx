"use client";
import Link from 'next/link';
import Image from 'next/image';
import { useAppDispatch, useAppSelector } from '@/store';
import { toogleFavorite } from '@/store/pokemons/pokemons';
import { SimplePokemon } from '../interfaces/simple-pokemon';
import { IoHeart, IoHeartOutline } from 'react-icons/io5';


interface PokemonCardProps {
    pokemon: SimplePokemon;
}

export const PokemonCard = ({ pokemon }: PokemonCardProps) => {

    const { id, name } = pokemon;
    const isPokemonFavorite = useAppSelector(state => !!state.pokemons.favorites[id]);

    const dispatch = useAppDispatch();

    const onToogleFavoritePokemon = () => {
        dispatch(toogleFavorite(pokemon));
    }

    return (
        <div className="mx-auto right-0 mt-2 w-60">
            <div className="flex flex-col bg-white rounded overflow-hidden shadow-lg">
                <div className="flex flex-col items-center justify-center text-center p-6 bg-gray-800 border-b">
                    <Image
                        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${pokemon.id}.svg`}
                        alt={pokemon.name}
                        width={100}
                        height={100}
                        className='w-5/6 aspect-square'
                        priority={false}
                    />
                    <p className="pt-2 text-lg font-semibold text-gray-50 capitalize">{name}</p>
                    <div className="mt-5">
                        <Link href={`/dashboard/pokemons/${name}`}
                            className="border rounded-full py-2 px-4 text-xs font-semibold text-gray-100"
                        >
                            More Information
                        </Link>
                    </div>
                </div>
                <div
                    className="px-4 py-2 hover:bg-gray-100 flex items-center justify-center cursor-pointer"
                    onClick={onToogleFavoritePokemon}
                >
                    <div className="text-red-600">
                        {isPokemonFavorite
                            ? (<IoHeart size={20} />)
                            : <IoHeartOutline size={20} />
                        }
                    </div>
                    <div className="pl-3">
                        <p className="text-sm font-medium text-gray-800 leading-none">
                            {isPokemonFavorite
                                ? 'Es favorito'
                                : 'No es favorito'
                            }
                        </p>
                        <p className="text-xs text-gray-500">View your favorites</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
