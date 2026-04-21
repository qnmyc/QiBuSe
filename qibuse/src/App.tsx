import './App.css';
import { NavigationProvider, useNavigation } from './NavigationContext';
import type { PageId } from './NavigationContext';


function PageContent() {
    const { activePage } = useNavigation();

    
    return (
        <div className="page-container">
            {activePage === 'page1' && <div>Page1</div>}
            {activePage === 'page2' && <div>Page2</div>}
            {activePage === 'page3' && <div>Page3</div>}
            {activePage === 'page4' && <div>Page4</div>}
            {activePage === 'page5' && <div>Page5</div>}
        </div>
    );
}

// --- 2. 底部导航栏组件 ---
function BottomNav() {
    const { activePage, setActivePage } = useNavigation();

    // 5个子组件的配置列表
    const navItems: PageId[] = ['page1', 'page2', 'page3', 'page4', 'page5'];

    return (
        <nav className="bottom-nav">
            {navItems.map((id) => (
                <div
                    key={id}
                    // 发送信号并接收回馈：如果 activePage 等于当前 id，则赋予 active 样式
                    className={`nav-item ${activePage === id ? 'active' : ''}`}
                    // 点击时，发送 id 信号到全局状态容器
                    onClick={() => setActivePage(id)}
                    aria-label={`切换到 ${id}`}
                />
            ))}
        </nav>
    );
}

// --- 3. 主 App 壳子 ---
function App() {
    return (
        // 用全局状态容器包裹整个应用
        <NavigationProvider>
            <main className="app-shell">
                <div className="iphone-frame" aria-label="iPhone 16 mock frame">
                    {/* 页面内容区 */}
                    <PageContent />
                    {/* 底部导航栏 */}
                    <BottomNav />
                </div>
            </main>
        </NavigationProvider>
    );
}

export default App;