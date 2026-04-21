// src/pages/PageA/components/SubWidget.tsx
import type { SubWidgetProps } from '../types';

export function SubWidget({ title, userInfo, isLoading, onActionClick }: SubWidgetProps) {
    if (isLoading) return <div>加载中...</div>;

    return (
        <div className="sub-widget">
            <h2>{title}</h2>
            {userInfo && (
                <button onClick={() => onActionClick(userInfo.id)}>
                    点击操作 {userInfo.name}
                </button>
            )}
        </div>
    );
}