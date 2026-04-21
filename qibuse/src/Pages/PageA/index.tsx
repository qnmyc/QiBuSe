// src/pages/PageA/index.tsx
import { usePageA } from './usePageA';
import { SubWidget } from './components/SubWidget';

export default function PageA() {
    // 这里的逻辑极度干净：只负责接收中枢分配的状态
    const { userData, isLoading, handleWidgetAction } = usePageA();

    return (
        <div className="page-a-container">
            <h1>这是 Page A 的页面骨架</h1>

            {/* 严格按照契约传递数据，子组件之间没有任何直接联系 */}
            <SubWidget
                title="用户信息面板"
                userInfo={userData}
                isLoading={isLoading}
                onActionClick={handleWidgetAction}
            />
        </div>
    );
}