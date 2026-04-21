// src/Pages/PageA/types.ts

// 1. 从全局引入通用契约（Task 从 TaskContext 引入）
import { Task } from '../../TaskContext';
import { Tag } from '../../types';

// 2. PageA 专属的数据模型
export interface UserData {
    id: string;
    name: string;
}

// 3. 这里保留只属于 PageA 的 UI 契约
export interface TaskListProps {
    tasks: Task[];         // 使用全局的任务类型
    activeTags: Tag[];     // 使用全局的标签类型
    onEdit: (id: string) => void;
}

export interface FilterBarProps {
    currentMode: 'total' | 'calendar'; // 只有 A 页面才有的显示模式
    onModeChange: (mode: 'total' | 'calendar') => void;
}

// 4. SubWidget 的 props 定义（SubWidget.tsx 依赖它）
export interface SubWidgetProps {
    title: string;
    userInfo: UserData | null;
    isLoading: boolean;
    onActionClick: (id: string) => void;
}