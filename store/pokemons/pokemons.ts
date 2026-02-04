import { SimplePokemon } from '@/pokemons';
import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface PokemonsState {
  favorites: {
    [key:string]: SimplePokemon;
  }
}

// Obtener el estado inicial desde el localStorage
// const getInitialState = (): PokemonsState => {
//   // @IMPORTANT: Esta opción es para evitar errores en el build, pero no es la ideal ya que puede causar inconsistencias entre el server y el cliente
//   // if (typeof window === 'undefined') return {};
//   const storedPokemons = localStorage.getItem('favorite-pokemons');
//   return storedPokemons ? JSON.parse(storedPokemons) : { favorites: {} };
// }

const initialState: PokemonsState = {
  favorites: {}
  // ...getInitialState(),
  // '1': { id: '1', name: 'Bulbasaur' }
};

export const pokemonsSlice = createSlice({
  name: 'pokemons',
  initialState,
  reducers: {

    loadPokemonsFromStorage: (state, action: PayloadAction<PokemonsState>) => {
      state.favorites = action.payload.favorites;
    },

    toogleFavorite: (state, action: PayloadAction<SimplePokemon>) => {
      const pokemon = action.payload;
      if (!!state.favorites[pokemon.id]) {
        delete state.favorites[pokemon.id];
        return;
      }
      state.favorites[pokemon.id] = pokemon;

      // @IMPORTANT: No se debe hacer en Redux
      // localStorage.setItem('favorite-pokemons', JSON.stringify(state.favorites));

    }
  },
});

// Action creators are generated for each case reducer function
export const { toogleFavorite, loadPokemonsFromStorage } = pokemonsSlice.actions;
export default pokemonsSlice.reducer;