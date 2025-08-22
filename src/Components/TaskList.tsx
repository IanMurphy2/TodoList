import { useCallback } from "react";
import type { ITask } from "../Interfaces/ITask";
import TaskCard from "./TaskCard";

const TaskList = ({ taskList, filter, dispatch }: { taskList: ITask[]; filter: string; dispatch: any }) => {
    const handleEditTask = useCallback((id: string) => dispatch({ type: "EDIT_TASK", payload: id }), [dispatch]);
    const handleDeleteTask = useCallback((id: string) => dispatch({ type: "REMOVE_TASK", payload: id }), [dispatch]);

    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            {taskList.length === 0 ? (
                <p className="text-center text-gray-500 text-lg">No hay tareas pendientes</p>
            ) : (
                <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                    {taskList.map((task: ITask) => {
                        if (filter == "completed") {
                            return task.completed && <TaskCard key={task.id} task={task} handleEditTask={handleEditTask} handleDeleteTask={handleDeleteTask} />;
                        }
                        if (filter == "pending") {
                            return !task.completed && <TaskCard key={task.id} task={task} handleEditTask={handleEditTask} handleDeleteTask={handleDeleteTask} />;
                        }
                        return <TaskCard key={task.id} task={task} handleEditTask={handleEditTask} handleDeleteTask={handleDeleteTask} />;
                    })}
                </div>
            )}
        </div>
    );
};

export default TaskList;
