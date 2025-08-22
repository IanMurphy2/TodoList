import { useEffect, useReducer } from "react";
import "./App.css";
import TaskForm from "./Components/TaskForm";
import TaskList from "./Components/TaskList";
import { reducer } from "./Context/TaskReducer";
import type { ITask } from "./Interfaces/ITask";
import TaskFilters from "./Components/TaskFilters";
import useLocalStorage from "./Hooks/useLocalStorage";

function App() {
    const [localTasks, setLocalTasks] = useLocalStorage("localTaks", []);

    const initialState = {
        tasks: localTasks as ITask[],
        filter: "all",
    };
    const [state, dispatch] = useReducer(reducer, initialState);

    useEffect(() => {
        setLocalTasks(state.tasks);
    }, [state.tasks, setLocalTasks]);

    return (
        <main className="bg-zinc-900 min-h-screen flex justify-center items-center p-4">
            <div className="bg-zinc-800 p-10 rounded-md w-full max-w-3xl">
                <header className="text-4xl font-bold text-white text-center mb-8">
                    Lista de Tareas
                </header>
                <div className="flex flex-col gap-8">
                    <TaskFilters dispatch={dispatch} />
                    <TaskForm dispatch={dispatch} />
                    <TaskList taskList={state.tasks || []} filter={state.filter} dispatch={dispatch} />
                </div>
            </div>
        </main>
    );
}

export default App;
