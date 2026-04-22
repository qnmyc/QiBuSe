/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useContext, type ReactNode } from 'react';
import { TaskProvider } from './TaskContext'; // 包裹 TaskProvider，确保全局可用

// 定义支持的页面ID类型（5个页面）
export type PageId = 'page1' | 'page2' | 'page3' | 'page4' | 'page5';

// 定义 Context 的数据结构
interface NavigationContextType {
    activePage: PageId;
    setActivePage: (id: PageId) => void;
}

// 创建 Context
const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

// 创建 Provider 组件
export function NavigationProvider({ children }: { children: ReactNode }) {
    const [activePage, setActivePage] = useState<PageId>('page1'); // 默认显示 page1

    return (
        // 在这里把 TaskProvider 包裹进来，省去在 App 根处手动添加
        <TaskProvider>
            <NavigationContext.Provider value={{ activePage, setActivePage }}>
                {children}
            </NavigationContext.Provider>
        </TaskProvider>
    );
}

// 创建自定义 Hook 方便子组件调用
export function useNavigation() {
    const context = useContext(NavigationContext);
    if (!context) {
        throw new Error('useNavigation 必须在 NavigationProvider 内部使用');
    }
    return context;
}
