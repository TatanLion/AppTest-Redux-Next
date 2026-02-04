import { configureStore, Middleware } from '@reduxjs/toolkit'
import { TypedUseSelectorHook, useSelector, useDispatch } from 'react-redux'
// Reducers
import { localStorageMiddleware } from './middlewares/localstorage.middleware'
import counterReducer from './counter/counterSlice'
import pokemonsSlice from './pokemons/pokemons'


export const store = configureStore({
  reducer: {
    counter: counterReducer,
    pokemons: pokemonsSlice,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(localStorageMiddleware as Middleware),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

// Custom hooks for using dispatch and selector with types
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;