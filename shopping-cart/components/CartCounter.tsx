"use client";

import { useAppDispatch, useAppSelector } from '@/store';
import { addOne, initCounterState, substractOne } from '@/store/counter/counterSlice';
import { useEffect } from 'react';

interface CartCounterProps {
    value?: number;
}

const getApiCounter = async () => {
    const res = await fetch('/api/counter', {
        cache: 'no-store'
    });
    const data = await res.json();
    return data.counter;
}

const CartCounter = ({ value = 0 }: CartCounterProps) => {

    const count = useAppSelector(state => state.counter.counter);
    const dispatch = useAppDispatch();

    // Initialize counter from API on mount
    useEffect(() => {
        getApiCounter()
            .then(counter => {
            dispatch(initCounterState(counter));
            });
    }, [dispatch]);

    // Initialize counter from prop value only once
    // useEffect(() => {
    //     // Initialize the counter only once
    //     dispatch(initCounterState(value));
    // }, [dispatch, value]);

    return (
        <>
            <span className="text-9xl">{count}</span>

            <div className="flex gap-2">
                <button
                    className="flex items-center justify-center p-2 rounded-xl bg-gray-900 text-white hover:bg-gray-600 transition-all w-[100px]"
                    onClick={() => dispatch(substractOne())}
                >
                    - 1
                </button>
                <button
                    className="flex items-center justify-center p-2 rounded-xl bg-gray-900 text-white hover:bg-gray-600 transition-all w-[100px]"
                    onClick={() => dispatch(addOne())}
                >
                    + 1
                </button>
            </div>
        </>
    )
}

export default CartCounter