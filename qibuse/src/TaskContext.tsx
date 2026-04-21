import { createContext, useState, useContext, type ReactNode } from 'react';

export interface Task {
    id: string;
    title: string;
    completed: boolean;
}

interface TaskContextType {
    tasks: Task[];
    setTasks: (tasks: Task[]) => void;
    addTask: (task: Task) => void;
    removeTask: (id: string) => void;
    toggleTask: (id: string) => void;
    isLoading: boolean;
    setIsLoading: (v: boolean) => void;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export function TaskProvider({ children }: { children: ReactNode }) {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    const addTask = (task: Task) => {
        setTasks(prev => {
            // 防止重复 id
            if (prev.find(t => t.id === task.id)) return prev;
            return [...prev, task];
        });
    };

    const removeTask = (id: string) => {
        setTasks(prev => prev.filter(t => t.id !== id));
    };

    const toggleTask = (id: string) => {
        setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    };

    return (
        <TaskContext.Provider value={{ tasks, setTasks, addTask, removeTask, toggleTask, isLoading, setIsLoading }}>
            {children}
        </TaskContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTasks() {
    const ctx = useContext(TaskContext);
    if (!ctx) {
        throw new Error('useTasks 必须在 TaskProvider 内部使用');
    }
    return ctx;
}

