import { useEffect, useState } from "react";
import useDebounce from "../Hooks/useDebouncer";

const TaskFilters = ({ dispatch }: any) => {
    const [filterValue, setFilterValue] = useState("");
    const debaunceValue = useDebounce(filterValue, 500);

    useEffect(() => {
        dispatch({ type: "SET_FILTER", payload: debaunceValue || "all" });
    }, [debaunceValue, dispatch]);

    return (
        <div className="flex justify-center">
            <input
                type="text"
                value={filterValue}
                onChange={(e) => setFilterValue(e.target.value)}
                placeholder="Buscar tarea..."
                className="w-full max-w-md bg-zinc-800 text-white px-4 py-2 rounded-md border border-zinc-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
        </div>
    );
};

export default TaskFilters;
