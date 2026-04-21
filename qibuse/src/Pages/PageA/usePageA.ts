/* eslint-disable react-hooks/set-state-in-effect */
// src/pages/PageA/usePageA.ts
import { useState, useEffect, useCallback } from 'react';
import { useNavigation } from '../../NavigationContext'; // 上层依赖的抽象注入点
import type { UserData } from './types';
import { useTasks } from '../../TaskContext'; // 使用全局任务仓库

export function usePageA() {
    // 1. 上层依赖注入 (只依赖 Hook 契约，不关心外部如何实现)
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { activePage, setActivePage } = useNavigation();

    // 2. 专属逻辑边界内的私有状态
    const [userData, setUserData] = useState<UserData | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    // 全局任务仓库（已搬出到 TaskContext）
    const { tasks, addTask } = useTasks();

    // 3. 副作用处理中枢 (例如拉取数据)
    useEffect(() => {
        setIsLoading(true);
        // 模拟 API 请求
        setTimeout(() => {
            setUserData({ id: '101', name: 'Player One' });
            setIsLoading(false);
        }, 1000);
    }, []);

    // 在 userData 加载后，向全局任务仓库添加一个示例任务（仅在未添加任务时）
    useEffect(() => {
        if (userData && tasks.length === 0) {
            addTask({ id: 'task-101', title: `任务 for ${userData.name}`, completed: false });
        }
    }, [userData, tasks.length, addTask]);

    // 4. 业务逻辑方法 (将被传递给子组件作为契约输出)
    const handleWidgetAction = useCallback((userId: string) => {
        console.log('Action triggered for user:', userId);
        // 甚至可以在这里调用上层依赖
        if (userId === '101') {
            setActivePage('page2'); // 比如完成操作后跳转到 page2
        }
    }, [setActivePage]);

    // 5. 将协调好的状态和方法暴漏给页面容器
    return {
        userData,
        isLoading,
        handleWidgetAction,
    };
}