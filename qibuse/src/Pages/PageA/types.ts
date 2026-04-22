// src/Pages/PageA/types.ts
import type { Task } from '../../TaskContext';
import type { Tag } from '../../types';

export interface UserData {
    id: string;
    name: string;
}

export interface TaskListProps {
    tasks: Task[];
    activeTags: Tag[];
    onEdit: (id: string) => void;
}

export interface FilterBarProps {
    currentMode: 'total' | 'calendar';
    onModeChange: (mode: 'total' | 'calendar') => void;
}

export interface SubWidgetProps {
    title: string;
    userInfo: UserData | null;
    isLoading: boolean;
    onActionClick: (id: string) => void;
}
