import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import './pageC.css';

type TabKey = '日' | '周' | '月';

type StatCard = {
    title: string;
    value: string;
    unit: string;
    kind: 'task' | 'time' | 'count' | 'avg';
};

type DailyBar = {
    label: string;
    height: number;
};

type DonutItem = {
    label: string;
    duration: string;
    color: string;
    percent: number;
};

type HourBar = {
    label: string;
    height: number;
};

type BarStyle = CSSProperties & Record<`--${string}`, string>;
type DonutRingStyle = CSSProperties & Record<`--${string}`, string>;

const STAT_CARDS: StatCard[] = [
    { title: '完成任务量', value: '320', unit: '个', kind: 'task' },
    { title: '专注时间', value: '243', unit: '时', kind: 'time' },
    { title: '专注次数', value: '105', unit: '次', kind: 'count' },
    { title: '日均时长', value: '40.5', unit: '时', kind: 'avg' },
];

const HEATMAP_LEVELS: number[][] = [
    [0, 1, 3, 2, 1, 0, 1, 2, 3, 1, 0, 0],
    [1, 3, 2, 1, 2, 3, 4, 2, 1, 4, 3, 1],
    [3, 2, 1, 0, 2, 1, 0, 1, 2, 3, 2, 0],
    [2, 1, 1, 2, 1, 0, 3, 3, 1, 0, 1, 1],
    [0, 1, 0, 1, 3, 1, 1, 0, 2, 1, 2, 0],
    [3, 1, 3, 1, 0, 1, 2, 1, 1, 0, 1, 3],
    [1, 3, 2, 0, 1, 0, 3, 3, 2, 1, 0, 1],
];

const HEATMAP_MONTHS = ['2月', '3月', '4月'];
const HEATMAP_MONTH_NUMBERS = [2, 3, 4];
const HEATMAP_COLUMNS_PER_MONTH = 4;
const HEATMAP_ROW_LABELS = ['一', '二', '三', '四', '五', '六', '七'];

const DAILY_BARS: DailyBar[] = [
    { label: '4.1', height: 72 },
    { label: '4.2', height: 58 },
    { label: '4.3', height: 0 },
    { label: '4.4', height: 28 },
    { label: '4.5', height: 0 },
    { label: '4.6', height: 66 },
    { label: '4.7', height: 54 },
    { label: '4.8', height: 10 },
    { label: '4.9', height: 84 },
    { label: '4.10', height: 16 },
];

const DONUT_ITEMS: DonutItem[] = [
    { label: '娱乐', duration: '20min', color: '#ffd96a', percent: 6 },
    { label: '健康', duration: '40min', color: '#ffbfc2', percent: 12 },
    { label: '工作', duration: '1h30min', color: '#7fd8f8', percent: 27 },
    { label: '学习', duration: '3h', color: '#aeb1ff', percent: 55 },
];

const HOUR_BARS: HourBar[] = [
    { label: '0时', height: 0 },
    { label: '1时', height: 0 },
    { label: '2时', height: 0 },
    { label: '3时', height: 0 },
    { label: '4时', height: 18 },
    { label: '5时', height: 38 },
    { label: '6时', height: 58 },
    { label: '7时', height: 80 },
    { label: '8时', height: 74 },
    { label: '9时', height: 48 },
    { label: '10时', height: 18 },
    { label: '11时', height: 0 },
    { label: '12时', height: 76 },
    { label: '13时', height: 84 },
    { label: '14时', height: 28 },
    { label: '15时', height: 10 },
    { label: '16时', height: 0 },
    { label: '17时', height: 62 },
    { label: '18时', height: 82 },
    { label: '19时', height: 34 },
    { label: '20时', height: 22 },
    { label: '21时', height: 0 },
    { label: '22时', height: 0 },
    { label: '23时', height: 0 },
];

const HEATMAP_COLORS = ['#edf8fb', '#c9f0f7', '#8cd3ef', '#65aae0', '#5e8fd3'];

function SectionCard({ className = '', children }: { className?: string; children: ReactNode }) {
    return <section className={`page-c-card ${className}`.trim()}>{children}</section>;
}

function getHeatmapText(month: number, day: number, taskCount: number) {
    return `${month}月${day}日完成了${taskCount}个任务`;
}

function StatTile({ card }: { card: StatCard }) {
    return (
        <article className={`page-c-stat kind-${card.kind}`}>
            <div className="page-c-stat-copy">
                <div className="page-c-stat-title">{card.title}</div>
                <div className="page-c-stat-value-row">
                    <span className="page-c-stat-value">{card.value}</span>
                    <span className="page-c-stat-unit">{card.unit}</span>
                </div>
            </div>
            <span className="page-c-stat-ornament" aria-hidden="true" />
        </article>
    );
}

function HeatmapGrid() {
    return (
        <div className="page-c-heatmap" aria-label="热力图">
            <div className="page-c-heatmap-legend" aria-hidden="true">
                <span>0%</span>
                <div className="page-c-heatmap-scale">
                    {HEATMAP_COLORS.map((color) => (
                        <span key={color} style={{ backgroundColor: color }} />
                    ))}
                </div>
                <span>100%</span>
            </div>

            <div className="page-c-heatmap-body">
                <div className="page-c-heatmap-rows">
                    {HEATMAP_LEVELS.map((levels, rowIndex) => (
                        <div key={HEATMAP_ROW_LABELS[rowIndex]} className="page-c-heatmap-row">
                            <div className="page-c-heatmap-row-label">{HEATMAP_ROW_LABELS[rowIndex]}</div>
                            <div className="page-c-heatmap-cells">
                                {levels.map((level, index) => {
                                    const month = HEATMAP_MONTH_NUMBERS[Math.floor(index / HEATMAP_COLUMNS_PER_MONTH)];
                                    const day = rowIndex * HEATMAP_COLUMNS_PER_MONTH + (index % HEATMAP_COLUMNS_PER_MONTH) + 1;
                                    const taskCount = Math.max(1, level * 2 + rowIndex + (index % 3));
                                    const heatmapText = getHeatmapText(month, day, taskCount);

                                    return (
                                        <div key={`${rowIndex}-${index}`} className="page-c-heatmap-cell-wrap">
                                            <button
                                                type="button"
                                                className="page-c-heatmap-cell"
                                                style={{ backgroundColor: HEATMAP_COLORS[level] }}
                                                aria-label={heatmapText}
                                            />
                                            <span className="page-c-heatmap-tooltip" aria-hidden="true">
                                                {heatmapText}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="page-c-heatmap-months" aria-hidden="true">
                {HEATMAP_MONTHS.map((month) => (
                    <span key={month}>{month}</span>
                ))}
            </div>
        </div>
    );
}

function useReadoutReady() {
    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
        const timer = window.setTimeout(() => {
            setIsReady(true);
        }, 60);

        return () => window.clearTimeout(timer);
    }, []);

    return isReady;
}

function DailyFocusChart() {
    const isReady = useReadoutReady();

    return (
        <div className={`page-c-bar-chart ${isReady ? 'is-ready' : ''}`}>
            <div className="page-c-chart-title">每日专注时间</div>
            <div className="page-c-chart-body page-c-chart-body--daily">
                <div className="page-c-chart-y-axis" aria-hidden="true">
                    <span>10h</span>
                    <span>5h</span>
                    <span>0h</span>
                </div>
                <div className="page-c-daily-bars">
                    {DAILY_BARS.map((bar, index) => {
                        const style = {
                            '--bar-height': `${bar.height}%`,
                            '--bar-delay': `${index * 55}ms`,
                        } as BarStyle;

                        return (
                            <div key={bar.label} className="page-c-daily-bar-group">
                                <div className="page-c-daily-bar-track">
                                    <span className="page-c-daily-bar" style={style} />
                                </div>
                                <span className="page-c-daily-bar-label">{bar.label}</span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

function DonutChart() {
    const isReady = useReadoutReady();
    const size = 220;
    const center = size / 2;
    const radii = [88, 72, 56, 40];
    const strokeWidth = 10;

    return (
        <div className={`page-c-donut-panel ${isReady ? 'is-ready' : ''}`}>
            <div className="page-c-chart-title">专注时间分布</div>
            <div className="page-c-donut-layout">
                <div className="page-c-donut" aria-hidden="true">
                    <svg viewBox={`0 0 ${size} ${size}`}>
                        {DONUT_ITEMS.map((item, index) => {
                            const radius = radii[index];
                            const circumference = 2 * Math.PI * radius;
                            const offset = circumference * (1 - item.percent / 100);
                            const style = {
                                '--circumference': `${circumference}`,
                                '--target-offset': `${offset}`,
                                '--ring-delay': `${index * 120}ms`,
                            } as DonutRingStyle;

                            return (
                                <g key={item.label}>
                                    <circle
                                        cx={center}
                                        cy={center}
                                        r={radius}
                                        fill="none"
                                        stroke="rgba(226, 226, 232, 0.92)"
                                        strokeWidth={strokeWidth}
                                    />
                                    <circle
                                        cx={center}
                                        cy={center}
                                        r={radius}
                                        fill="none"
                                        stroke={item.color}
                                        strokeWidth={strokeWidth}
                                        strokeLinecap="round"
                                        className="page-c-donut-progress"
                                        style={style}
                                        transform={`rotate(-90 ${center} ${center})`}
                                    />
                                </g>
                            );
                        })}
                    </svg>
                </div>

                <div className="page-c-donut-legend">
                    {DONUT_ITEMS.map((item) => (
                        <div key={item.label} className="page-c-donut-legend-item">
                            <span className="page-c-donut-dot" style={{ backgroundColor: item.color }} />
                            <div className="page-c-donut-copy">
                                <span className="page-c-donut-label">{item.label}</span>
                                <span className="page-c-donut-duration">{item.duration}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

function HourDistributionChart() {
    const isReady = useReadoutReady();

    return (
        <div className={`page-c-hour-chart ${isReady ? 'is-ready' : ''}`}>
            <div className="page-c-chart-title">专注时段分布</div>
            <div className="page-c-hour-chart-body">
                <div className="page-c-hour-chart-y-axis" aria-hidden="true">
                    <span>60min</span>
                    <span>30min</span>
                    <span>0h</span>
                </div>
                <div className="page-c-hour-chart-grid">
                    <div className="page-c-hour-chart-lines" aria-hidden="true">
                        <span />
                        <span />
                        <span />
                    </div>
                    <div className="page-c-hour-bars">
                        {HOUR_BARS.map((bar, index) => {
                            const style = {
                                '--bar-height': `${bar.height}%`,
                                '--bar-delay': `${index * 35}ms`,
                            } as BarStyle;

                            return (
                                <div key={bar.label} className="page-c-hour-bar-group">
                                    <div className="page-c-hour-bar-track">
                                        <span className="page-c-hour-bar" style={style} />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                    <div className="page-c-hour-chart-x-axis" aria-hidden="true">
                        <span>0时</span>
                        <span>12时</span>
                        <span>24时</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function PageC() {
    const [activeTab, setActiveTab] = useState<TabKey>('日');

    return (
        <section className="page-c-screen" aria-label="页面 C">
            <div className="page-c-scroll">
                <div className="page-c-content">
                    <SectionCard className="page-c-hero-card">
                        <div className="page-c-hero-copy">
                            <p className="page-c-hero-title">您使用起步色已经</p>
                            <div className="page-c-hero-days">
                                <span className="page-c-hero-number">56</span>
                                <span className="page-c-hero-unit">天了</span>
                            </div>
                        </div>
                        <span className="page-c-hero-orbit page-c-hero-orbit--large" aria-hidden="true" />
                        <span className="page-c-hero-orbit page-c-hero-orbit--small" aria-hidden="true" />
                        <span className="page-c-hero-glow page-c-hero-glow--one" aria-hidden="true" />
                        <span className="page-c-hero-glow page-c-hero-glow--two" aria-hidden="true" />
                    </SectionCard>

                    <div className="page-c-stat-grid">
                        {STAT_CARDS.map((card) => (
                            <StatTile key={card.title} card={card} />
                        ))}
                    </div>

                    <SectionCard className="page-c-panel--heatmap">
                        <div className="page-c-panel-header">
                            <div className="page-c-chart-title">热力图</div>
                            <HeatmapGrid />
                        </div>
                    </SectionCard>

                    <div className="page-c-controls">
                        <div className="page-c-tabs" role="tablist" aria-label="时间维度切换">
                            {(['日', '周', '月'] as TabKey[]).map((tab) => (
                                <button
                                    key={tab}
                                    type="button"
                                    className={`page-c-tab ${activeTab === tab ? 'is-active' : ''}`}
                                    onClick={() => setActiveTab(tab)}
                                    aria-pressed={activeTab === tab}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>

                        <div className="page-c-date-pill">2026.03.04</div>
                    </div>

                    <SectionCard key={`daily-${activeTab}`}>
                        <DailyFocusChart />
                    </SectionCard>

                    <SectionCard key={`donut-${activeTab}`}>
                        <DonutChart />
                    </SectionCard>

                    <SectionCard key={`hour-${activeTab}`} className="page-c-hour-panel">
                        <HourDistributionChart />
                    </SectionCard>
                </div>
            </div>
        </section>
    );
}
