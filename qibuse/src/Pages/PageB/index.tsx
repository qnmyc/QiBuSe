import { useNavigation } from '../../NavigationContext';
import './pageB.css';

function QuoteIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
                d="M7.5 6.5c-1.8 0-3 1.2-3 2.9v3.6c0 1.4 1.1 2.5 2.5 2.5h1.2v2.1c0 .6.5 1.1 1.1 1.1h1.6V12H7.9c-.7 0-1.2-.5-1.2-1.2v-.9c0-.7.5-1.2 1.2-1.2h1.3V6.5H7.5Zm9 0c-1.8 0-3 1.2-3 2.9v3.6c0 1.4 1.1 2.5 2.5 2.5h1.2v2.1c0 .6.5 1.1 1.1 1.1h1.6V12h-1.9c-.7 0-1.2-.5-1.2-1.2v-.9c0-.7.5-1.2 1.2-1.2h1.3V6.5h-2.8Z"
                fill="currentColor"
            />
        </svg>
    );
}

function ArrowIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6.5 12h11M13 7.5 17.5 12 13 16.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

const ORBIT_LAYERS = [
    { className: 'is-outer', size: 304, delay: 0 },
    { className: 'is-middle', size: 238, delay: -2.2 },
    { className: 'is-inner', size: 160, delay: -4.4 },
];

const SLIDER_WAVES = [
    { size: 92, left: 0, opacity: 0.5 },
    { size: 80, left: 16, opacity: 0.4 },
    { size: 68, left: 32, opacity: 0.3 },
    { size: 58, left: 46, opacity: 0.24 },
];

export default function PageB() {
    const { setActivePage } = useNavigation();

    return (
        <section className="page-b-screen" aria-label="页面 B">
            <header className="page-b-hero">
                <div className="page-b-copy" aria-label="页面文案">
                    <p>比眼泪先涌出来的是我的勇敢</p>
                    <p>我有承载一切的能力</p>
                </div>

                <span className="page-b-quote" aria-hidden="true">
                    <QuoteIcon />
                </span>
            </header>

            <div className="page-b-orbit-shell">
                <div className="page-b-orbit" aria-hidden="true">
                    {ORBIT_LAYERS.map((layer) => (
                        <span
                            key={layer.className}
                            className={`page-b-orbit-layer ${layer.className}`}
                            style={{
                                width: `${layer.size}px`,
                                height: `${layer.size}px`,
                                animationDelay: `${layer.delay}s`,
                            }}
                        />
                    ))}
                </div>
            </div>

            <div className="page-b-slider" aria-label="英语作业滑动条">
                <div className="page-b-slider-waves" aria-hidden="true">
                    <div className="page-b-slider-wave-runner">
                        {SLIDER_WAVES.map((wave, index) => (
                            <span
                                key={`wave-a-${index}`}
                                className="page-b-slider-wave"
                                style={{
                                    width: `${wave.size}px`,
                                    height: `${wave.size}px`,
                                    left: `${wave.left}px`,
                                    opacity: wave.opacity,
                                }}
                            />
                        ))}
                    </div>
                    <div className="page-b-slider-wave-runner is-second">
                        {SLIDER_WAVES.map((wave, index) => (
                            <span
                                key={`wave-b-${index}`}
                                className="page-b-slider-wave"
                                style={{
                                    width: `${wave.size}px`,
                                    height: `${wave.size}px`,
                                    left: `${wave.left}px`,
                                    opacity: wave.opacity,
                                }}
                            />
                        ))}
                    </div>
                </div>
                <span className="page-b-slider-label">英语作业</span>
            </div>

            <div className="page-b-cards" aria-label="页面入口">
                <button type="button" className="page-b-card" onClick={() => setActivePage('page3')} aria-label="进入正向入口">
                    <span className="page-b-card-arrow" aria-hidden="true">
                        <ArrowIcon />
                    </span>
                    <span className="page-b-card-watermark" aria-hidden="true">
                        正
                    </span>
                </button>

                <button type="button" className="page-b-card" onClick={() => setActivePage('page4')} aria-label="进入反向入口">
                    <span className="page-b-card-arrow" aria-hidden="true">
                        <ArrowIcon />
                    </span>
                    <span className="page-b-card-watermark" aria-hidden="true">
                        反
                    </span>
                </button>
            </div>
        </section>
    );
}
