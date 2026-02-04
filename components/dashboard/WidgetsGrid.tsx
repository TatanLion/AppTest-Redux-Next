"use client";
import { IoCalculator } from "react-icons/io5";
import { useAppSelector } from "@/store"
import { SimpleWidget } from "./SimpleWidget"

export const WidgetsGrid = () => {
    
    const counter = useAppSelector(state => state.counter.counter);

    return (
        <div className="flex flex-wrap p-2 items-center justify-center mt-4">
            <SimpleWidget 
                title={counter.toString()}
                subtitle="Counter"
                label="Valor del Contador"
                href="/dashboard/counter"
                icon={ <IoCalculator size={35} className="text-blue-700" /> }
            />
        </div>
    )
}
