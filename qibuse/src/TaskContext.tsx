import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';

export type TaskTone = 'sand' | 'lavender' | 'rose' | 'ice';
export type TaskKind = 'demo' | 'user';

export interface Task {
    id: string;
    title: string;
    completed: boolean;
    createdAt: number;
    ddl: number | null;
    remark: string;
    priority: number;
    pinned: boolean;
    manualOrder: number;
    tagIds: string[];
    aiSubTasks: Array<{ type: 'typeA' | 'typeB'; description: string }>;
    aiencouragement: string;
    kind: TaskKind;
    tone: TaskTone;
    selectedTagId?: string | null;
    selectedMethodIds?: string[];
    simplifyVisible?: boolean;
    simplifyTypingStarted?: boolean;
    simplifyTypedSteps?: string[];
    simplifyVisibleStepCount?: number;
    activeTool?: 'clock' | 'grid' | 'note' | null;
}

interface TaskContextType {
    tasks: Task[];
    setTasks: (tasks: Task[]) => void;
    addTask: (task: Task) => void;
    updateTask: (id: string, updates: Partial<Omit<Task, 'id'>>) => void;
    removeTask: (id: string) => void;
    toggleTask: (id: string) => void;
    isLoading: boolean;
    setIsLoading: (v: boolean) => void;
}

const DEMO_TASKS: Task[] = [
    {
        id: 'demo-english-reading',
        title: '英语阅读',
        completed: false,
        createdAt: 0,
        ddl: null,
        remark: '周五课上要检查',
        priority: 1,
        pinned: false,
        manualOrder: 1,
        tagIds: [],
        aiSubTasks: [],
        aiencouragement: '',
        kind: 'demo',
        tone: 'sand',
        selectedTagId: null,
        selectedMethodIds: [],
        simplifyVisible: false,
        simplifyTypingStarted: false,
        simplifyTypedSteps: [],
        simplifyVisibleStepCount: 0,
        activeTool: null,
    },
    {
        id: 'demo-math-homework',
        title: '高数作业',
        completed: false,
        createdAt: 0,
        ddl: null,
        remark: 'P30-31',
        priority: 1,
        pinned: false,
        manualOrder: 2,
        tagIds: [],
        aiSubTasks: [],
        aiencouragement: '',
        kind: 'demo',
        tone: 'lavender',
        selectedTagId: null,
        selectedMethodIds: [],
        simplifyVisible: false,
        simplifyTypingStarted: false,
        simplifyTypedSteps: [],
        simplifyVisibleStepCount: 0,
        activeTool: null,
    },
    {
        id: 'demo-reading',
        title: '看书',
        completed: false,
        createdAt: 0,
        ddl: null,
        remark: '',
        priority: 1,
        pinned: false,
        manualOrder: 3,
        tagIds: [],
        aiSubTasks: [],
        aiencouragement: '',
        kind: 'demo',
        tone: 'rose',
        selectedTagId: null,
        selectedMethodIds: [],
        simplifyVisible: false,
        simplifyTypingStarted: false,
        simplifyTypedSteps: [],
        simplifyVisibleStepCount: 0,
        activeTool: null,
    },
    {
        id: 'demo-finish-1',
        title: '任务任务任务任务任务任务任务',
        completed: true,
        createdAt: 0,
        ddl: null,
        remark: '',
        priority: 1,
        pinned: false,
        manualOrder: 4,
        tagIds: [],
        aiSubTasks: [],
        aiencouragement: '',
        kind: 'demo',
        tone: 'ice',
        selectedTagId: null,
        selectedMethodIds: [],
        simplifyVisible: false,
        simplifyTypingStarted: false,
        simplifyTypedSteps: [],
        simplifyVisibleStepCount: 0,
        activeTool: null,
    },
    {
        id: 'demo-finish-2',
        title: '任务任务任务任务任务任务任务',
        completed: true,
        createdAt: 0,
        ddl: null,
        remark: '',
        priority: 1,
        pinned: false,
        manualOrder: 5,
        tagIds: [],
        aiSubTasks: [],
        aiencouragement: '',
        kind: 'demo',
        tone: 'ice',
        selectedTagId: null,
        selectedMethodIds: [],
        simplifyVisible: false,
        simplifyTypingStarted: false,
        simplifyTypedSteps: [],
        simplifyVisibleStepCount: 0,
        activeTool: null,
    },
    {
        id: 'demo-finish-3',
        title: '任务任务任务任务任务任务任务',
        completed: true,
        createdAt: 0,
        ddl: null,
        remark: '',
        priority: 1,
        pinned: false,
        manualOrder: 6,
        tagIds: [],
        aiSubTasks: [],
        aiencouragement: '',
        kind: 'demo',
        tone: 'ice',
        selectedTagId: null,
        selectedMethodIds: [],
        simplifyVisible: false,
        simplifyTypingStarted: false,
        simplifyTypedSteps: [],
        simplifyVisibleStepCount: 0,
        activeTool: null,
    },
];

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export function TaskProvider({ children }: { children: ReactNode }) {
    const [tasks, setTasks] = useState<Task[]>(DEMO_TASKS);
    const [isLoading, setIsLoading] = useState(false);

    const addTask = useCallback((task: Task) => {
        setTasks((prev) => {
            if (prev.find((t) => t.id === task.id)) return prev;
            return [...prev, task];
        });
    }, []);

    const updateTask = useCallback((id: string, updates: Partial<Omit<Task, 'id'>>) => {
        setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, ...updates } : task)));
    }, []);

    const removeTask = useCallback((id: string) => {
        setTasks((prev) => prev.filter((t) => t.id !== id));
    }, []);

    const toggleTask = useCallback((id: string) => {
        setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
    }, []);

    return (
        <TaskContext.Provider value={{ tasks, setTasks, addTask, updateTask, removeTask, toggleTask, isLoading, setIsLoading }}>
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
