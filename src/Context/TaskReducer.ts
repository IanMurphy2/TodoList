import type { ITask } from "../Interfaces/ITask";

export const reducer = (state: any, action: any) => {

    switch (action.type) {
        case "ADD_TASK":
            return { ...state, tasks: [...state.tasks, action.payload] };
        case "REMOVE_TASK":
            return { ...state, tasks: state.tasks.filter((task: any) => task.id !== action.payload) };
        case `EDIT_TASK`:
            return { ...state, tasks: state.tasks.map((task: ITask) => (task.id == action.payload ? { ...task, completed: !task.completed } : task)) };
        case `SET_FILTER`:
            return { ...state, filter: action.payload };
        default:
            return state;
    }
};
