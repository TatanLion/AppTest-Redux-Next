"use client";

import { useEffect } from "react";
import { Provider } from "react-redux";
import { store } from ".";
import { loadPokemonsFromStorage } from "./pokemons/pokemons";


interface ProvidersProps {
  children: React.ReactNode;
}

export const Providers = ({ children }: ProvidersProps) => {

  useEffect(() => {
    const storedPokemons = JSON.parse(localStorage.getItem('favorite-pokemons') ?? '{}');
    store.dispatch( loadPokemonsFromStorage(storedPokemons) );
  }, []);

  return (
    <Provider store={store}>
      {children}
    </Provider>
  )
}
