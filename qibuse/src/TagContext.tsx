import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import type { Tag } from './tags';

export interface TagContextType {
    tags: Tag[];
    updateTag: (id: string, updates: Partial<Omit<Tag, 'id' | 'isSystem'>>) => void;
}

const defaultTags: Tag[] = [
    {
        id: 'tag-1',
        name: '系统标签 1',
        prop01: '系统属性 1',
        prop02: '',
        prop03: '',
        prop04: '',
        prop05: '',
        prop06: '',
        isSystem: true,
        icon: '📌',
        color: '#3b82f6',
    },
    {
        id: 'tag-2',
        name: '系统标签 2',
        prop01: '系统属性 2',
        prop02: '',
        prop03: '',
        prop04: '',
        prop05: '',
        prop06: '',
        isSystem: true,
        icon: '⭐',
        color: '#8b5cf6',
    },
    {
        id: 'tag-3',
        name: '系统标签 3',
        prop01: '系统属性 3',
        prop02: '',
        prop03: '',
        prop04: '',
        prop05: '',
        prop06: '',
        isSystem: true,
        icon: '✅',
        color: '#10b981',
    },
    {
        id: 'tag-4',
        name: '系统标签 4',
        prop01: '系统属性 4',
        prop02: '',
        prop03: '',
        prop04: '',
        prop05: '',
        prop06: '',
        isSystem: true,
        icon: '🧭',
        color: '#f59e0b',
    },
    {
        id: 'tag-5',
        name: '系统标签 5',
        prop01: '系统属性 5',
        prop02: '',
        prop03: '',
        prop04: '',
        prop05: '',
        prop06: '',
        isSystem: true,
        icon: '📒',
        color: '#ef4444',
    },
    {
        id: 'tag-6',
        name: '系统标签 6',
        prop01: '系统属性 6',
        prop02: '',
        prop03: '',
        prop04: '',
        prop05: '',
        prop06: '',
        isSystem: true,
        icon: '🪄',
        color: '#14b8a6',
    },
    {
        id: 'tag-7',
        name: '自定义标签',
        prop01: '用户输入 1',
        prop02: '用户输入 2',
        prop03: '用户输入 3',
        prop04: '用户输入 4',
        prop05: '用户输入 5',
        prop06: '用户输入 6',
        isSystem: false,
        icon: '✏️',
        color: '#6b7280',
    },
];

const TagContext = createContext<TagContextType | undefined>(undefined);

export function TagProvider({ children }: { children: ReactNode }) {
    const [tags, setTags] = useState<Tag[]>(defaultTags);

    const updateTag = useCallback((id: string, updates: Partial<Omit<Tag, 'id' | 'isSystem'>>) => {
        setTags(prev => {
            const currentTag = prev.find(tag => tag.id === id);
            if (!currentTag) {
                return prev;
            }

            if (currentTag.isSystem === true) {
                throw new Error('系统预设标签不允许修改');
            }

            return prev.map(tag => (tag.id === id ? { ...tag, ...updates } : tag));
        });
    }, []);

    return (
        <TagContext.Provider value={{ tags, updateTag }}>
            {children}
        </TagContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTags() {
    const ctx = useContext(TagContext);
    if (!ctx) {
        throw new Error('useTags 必须在 TagProvider 内部使用');
    }
    return ctx;
}
