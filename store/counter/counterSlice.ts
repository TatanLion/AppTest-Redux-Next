import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface CounterState {
    counter: number;
    isReady: boolean;
}

const initialState: CounterState = {
    counter: 0,
    isReady: false,
}

export const counterSlice = createSlice({
    name: 'counter',
    initialState,
    reducers: {

        initCounterState(state, action: PayloadAction<number>) {
            if(state.isReady) return;
            state.isReady = true;
            state.counter = action.payload;
        },

        addOne(state) {
            state.counter += 1;
        },
        substractOne(state) {
            if (state.counter === 0) return;
            state.counter -= 1;
        },
        resetCount(state, action: PayloadAction<number>) {
            if(action.payload < 0) action.payload = 0;
            state.counter = action.payload;
        }

    },
});

// Action creators are generated for each case reducer function
export const { addOne, substractOne, resetCount, initCounterState } = counterSlice.actions;
// Default export the reducer
export default counterSlice.reducer;