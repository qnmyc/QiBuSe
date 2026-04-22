import type { SubWidgetProps } from '../types';

export function SubWidget({ title, userInfo, isLoading }: SubWidgetProps) {
    return (
        <div className="sub-widget">
            <p>{isLoading ? '加载中...' : `${title}${userInfo ? `：${userInfo.name}` : ''}`}</p>
        </div>
    );
}
