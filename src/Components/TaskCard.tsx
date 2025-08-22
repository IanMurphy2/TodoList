import React from "react";
import type { ITask } from "../Interfaces/ITask";

const TaskCardMemo = ({ task, handleEditTask, handleDeleteTask }: { task: ITask; handleEditTask: Function; handleDeleteTask: Function }) => {
    return (
        <div className="bg-zinc-700 rounded-lg p-5 flex flex-col justify-between border border-transparent hover:border-indigo-500 transition-colors duration-300">
            <div>
                <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-white tracking-tight">{task.title}</h3>
                    <button
                        onClick={() => handleDeleteTask(task.id)}
                        className="p-1 rounded-full text-gray-400 hover:text-red-400 hover:bg-red-500/20 transition-colors"
                        aria-label="Eliminar tarea"
                    >
                        <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path
                                fillRule="evenodd"
                                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                                clipRule="evenodd"
                            />
                        </svg>
                    </button>
                </div>
                <p className="text-gray-400 text-base mb-4">{task.description}</p>
            </div>
            <div className="flex justify-between items-center">
                <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold
                        ${task.completed ? "bg-green-600/20 text-green-400 border border-green-500/30" : "bg-yellow-600/20 text-yellow-400 border border-yellow-500/30"}`}
                >
                    {task.completed ? "Completada" : "Pendiente"}
                </span>
                <button
                    onClick={() => handleEditTask(task.id)}
                    className={`inline-flex items-center px-4 py-2 rounded-md text-sm font-medium transition-colors
                        ${task.completed ? "bg-zinc-600 text-white hover:bg-zinc-500" : "bg-indigo-600 text-white hover:bg-indigo-700"}`}
                >
                    {task.completed ? "Pendiente" : "Completar"}
                </button>
            </div>
        </div>
    );
};

const TaskCard = React.memo(TaskCardMemo);

export default TaskCard;
