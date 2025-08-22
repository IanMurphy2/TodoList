import React, { useState } from "react";
import type { ITask } from "../Interfaces/ITask";

const TaskForm = ({ dispatch }: { dispatch: any }) => {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");


    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const newTask: ITask = {
            id: crypto.randomUUID(),
            title,
            description,
            completed: false,
        };

        dispatch({ type: "ADD_TASK", payload: newTask });
    };

    return (
        <form onSubmit={handleSubmit} className="bg-zinc-700 p-6 rounded-lg flex flex-col md:flex-row gap-4 items-center">
            <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Título de la tarea..."
                className="w-full md:w-1/3 bg-zinc-800 text-white px-4 py-2 rounded-md border border-zinc-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                required
            />
            <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Descripción..."
                className="w-full md:flex-grow bg-zinc-800 text-white px-4 py-2 rounded-md border border-zinc-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                required
            />
            <button
                type="submit"
                className="w-full md:w-auto bg-indigo-600 text-white py-2 px-6 rounded-md hover:bg-indigo-700 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-zinc-800"
            >
                Agregar
            </button>
        </form>
    );
};

export default TaskForm;
