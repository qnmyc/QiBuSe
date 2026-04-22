import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react';
import { usePageA, type TaskCard } from './usePageA';
import './pageA.css';

type PageAProps = {
    onCreateTaskClick: () => void;
    onEditTask: (id: string) => void;
    onDeleteTask: (id: string) => void;
};

const SWIPE_ACTION_WIDTH = 152;
const SWIPE_OPEN_THRESHOLD = 72;
const DELETE_COLLAPSE_DURATION = 220;

function CalendarIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3.5" y="4.5" width="17" height="16" rx="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <path d="M8 3.5v4M16 3.5v4M3.5 9.5h17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
    );
}

function ListIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="4" y="4" width="16" height="16" rx="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <path d="M8 8.5h8M8 12h8M8 15.5h8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
    );
}

function PlusIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 5.5v13M5.5 12h13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
    );
}

function EditIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4.7 15.2 15.2 4.7l4.1 4.1-10.5 10.5H4.7v-4.1Z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
            <path d="M13.6 6.3 17.7 10.4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
    );
}

function TrashIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="4.6" y="4.9" width="14.8" height="3.6" rx="1.8" fill="currentColor" />
            <path d="M8.1 8.8h7.8c.7 0 1.2.6 1.1 1.3l-.7 9.1c-.1.9-.8 1.6-1.7 1.6H9.4c-.9 0-1.6-.7-1.7-1.6L7 10.1c-.1-.7.4-1.3 1.1-1.3Z" fill="currentColor" />
            <path d="M10 11.1v5.1M14 11.1v5.1" fill="none" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
    );
}

function TaskMarker({ completed }: { completed?: boolean }) {
    return completed ? (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <path d="M8.5 12.2l2.2 2.2 4.8-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    ) : (
        <span aria-hidden="true" className="page-a-card-dot" />
    );
}

function TimeDot() {
    return <span aria-hidden="true" className="schedule-time-dot" />;
}

function SwipeableTaskCard({
    card,
    isOpen,
    onOpen,
    onClose,
    onEdit,
    onDelete,
}: {
    card: TaskCard;
    isOpen: boolean;
    onOpen: () => void;
    onClose: () => void;
    onEdit: (id: string) => void;
    onDelete: (id: string) => void;
}) {
    const [dragOffset, setDragOffset] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const currentOffsetRef = useRef(0);
    const pointerRef = useRef({
        active: false,
        startX: 0,
        startY: 0,
        startOffset: 0,
    });
    const deleteTimerRef = useRef<number | null>(null);

    useEffect(() => {
        if (isDragging) {
            return;
        }

        setDragOffset(isOpen ? -SWIPE_ACTION_WIDTH : 0);
        currentOffsetRef.current = isOpen ? -SWIPE_ACTION_WIDTH : 0;
    }, [isDragging, isOpen]);

    useEffect(() => {
        return () => {
            if (deleteTimerRef.current !== null) {
                window.clearTimeout(deleteTimerRef.current);
            }
        };
    }, []);

    const settlePosition = (offset: number) => {
        const shouldStayOpen = offset < -SWIPE_OPEN_THRESHOLD;
        setIsDragging(false);
        setDragOffset(shouldStayOpen ? -SWIPE_ACTION_WIDTH : 0);
        if (shouldStayOpen) {
            onOpen();
        } else {
            onClose();
        }
        pointerRef.current.active = false;
    };

    const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
        if (isDeleting) {
            return;
        }

        pointerRef.current = {
            active: true,
            startX: event.clientX,
            startY: event.clientY,
            startOffset: isOpen ? -SWIPE_ACTION_WIDTH : 0,
        };
        setDragOffset(isOpen ? -SWIPE_ACTION_WIDTH : 0);
        currentOffsetRef.current = isOpen ? -SWIPE_ACTION_WIDTH : 0;
        event.currentTarget.setPointerCapture(event.pointerId);
    };

    const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
        if (!pointerRef.current.active) {
            return;
        }

        const deltaX = event.clientX - pointerRef.current.startX;
        const deltaY = event.clientY - pointerRef.current.startY;

        if (!isDragging) {
            if (Math.abs(deltaX) < 8 || Math.abs(deltaX) <= Math.abs(deltaY)) {
                return;
            }

            setIsDragging(true);
            onOpen();
        }

        const nextOffset = Math.max(-SWIPE_ACTION_WIDTH, Math.min(0, pointerRef.current.startOffset + deltaX));
        currentOffsetRef.current = nextOffset;
        setDragOffset(nextOffset);
    };

    const handlePointerUp = () => {
        if (!pointerRef.current.active) {
            return;
        }

        settlePosition(currentOffsetRef.current);
    };

    const handlePointerCancel = () => {
        if (!pointerRef.current.active) {
            return;
        }

        settlePosition(currentOffsetRef.current);
    };

    const handleEditClick = () => {
        onClose();
        onEdit(card.id);
    };

    const handleDeleteClick = () => {
        if (isDeleting) {
            return;
        }

        onClose();
        setIsDeleting(true);
        if (deleteTimerRef.current !== null) {
            window.clearTimeout(deleteTimerRef.current);
        }
        deleteTimerRef.current = window.setTimeout(() => {
            onDelete(card.id);
            deleteTimerRef.current = null;
        }, DELETE_COLLAPSE_DURATION);
    };

    const style = {
        '--swipe-x': `${dragOffset}px`,
    } as CSSProperties;

    return (
        <div className={`task-card-swipe-shell tone-${card.tone} ${isDeleting ? 'is-deleting' : ''}`} style={style}>
            <div className="task-card-swipe-actions">
                <button type="button" className="task-card-swipe-action is-edit" onClick={handleEditClick} onMouseDown={(event) => event.preventDefault()}>
                    <EditIcon />
                    <span>编辑</span>
                </button>
                <button type="button" className="task-card-swipe-action is-delete" onClick={handleDeleteClick} onMouseDown={(event) => event.preventDefault()}>
                    <TrashIcon />
                    <span>垃圾桶</span>
                </button>
            </div>

            <article
                className={`task-card tone-${card.tone} ${card.completed ? 'is-completed' : ''} ${isDragging ? 'is-dragging' : ''}`}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerCancel}
                onPointerLeave={handlePointerUp}
                style={style}
            >
                <div className="task-card-icon">
                    <TaskMarker completed={card.completed} />
                </div>

                <div className={`task-card-copy ${card.completed ? 'is-struck' : ''}`}>
                    <h2>{card.title}</h2>
                    {card.subtitle ? <p>{card.subtitle}</p> : null}
                </div>
            </article>
        </div>
    );
}

export default function PageA({ onCreateTaskClick, onEditTask, onDeleteTask }: PageAProps) {
    const {
        calendarDays,
        completedCount,
        displayMode,
        monthLabel,
        scheduleCards,
        selectedDate,
        setDisplayMode,
        setSelectedDate,
        taskCards,
        weekdayLabels,
    } = usePageA();
    const [openSwipeTaskId, setOpenSwipeTaskId] = useState<string | null>(null);

    const showDemoTaskArea = selectedDate === 7;
    const showGeneratedTaskArea = displayMode === 'todo' && selectedDate !== 7 && taskCards.length > 0;
    const showTaskCards = showDemoTaskArea || showGeneratedTaskArea;
    const showScheduleScene = showDemoTaskArea && displayMode === 'schedule';

    return (
        <section className="page-a-container" aria-label="页面 A">
            <div className="page-a-top">
                <div className="page-a-header">
                    <button type="button" className="month-selector" aria-label={`当前月份 ${monthLabel}`}>
                        <span>{monthLabel}</span>
                        <span className="month-selector-caret" aria-hidden="true" />
                    </button>

                    <div className="mode-switch" role="tablist" aria-label="页面模式切换">
                        <button
                            type="button"
                            className={`mode-switch-button ${displayMode === 'todo' ? 'active' : ''}`}
                            onClick={() => setDisplayMode('todo')}
                            aria-pressed={displayMode === 'todo'}
                        >
                            待办
                        </button>
                        <button
                            type="button"
                            className={`mode-switch-button ${displayMode === 'schedule' ? 'active' : ''}`}
                            onClick={() => setDisplayMode('schedule')}
                            aria-pressed={displayMode === 'schedule'}
                        >
                            日程
                        </button>
                    </div>
                </div>

                <div className="calendar-panel">
                    <div className="weekday-row" aria-hidden="true">
                        {weekdayLabels.map((label) => (
                            <span key={label}>{label}</span>
                        ))}
                    </div>

                    <div className="calendar-grid">
                        {calendarDays.map((day, index) =>
                            day.isPlaceholder ? (
                                <span key={`empty-${index}`} className="calendar-placeholder" aria-hidden="true" />
                            ) : (
                                <button
                                    key={day.day}
                                    type="button"
                                    className={['calendar-day', day.isSelected ? 'is-selected' : '', day.hasDot ? 'has-dot' : ''].join(' ')}
                                    onClick={() => setSelectedDate(day.day!)}
                                    aria-pressed={selectedDate === day.day}
                                    aria-label={`${monthLabel}${day.day}日`}
                                >
                                    {day.hasDot && <span className="calendar-dot" aria-hidden="true" />}
                                    <span className="calendar-number">{day.day}</span>
                                </button>
                            ),
                        )}
                    </div>
                </div>
            </div>

            <div className="page-a-body">
                <div className="page-a-toolbar">
                    <div className="page-a-progress">
                        <span className="page-a-progress-badge" aria-hidden="true">
                            ✓
                        </span>
                        <span>已完成{completedCount}项</span>
                    </div>

                    <div className="page-a-actions" aria-label="页面快捷操作">
                        <button type="button" className="icon-button" aria-label="列表视图">
                            <ListIcon />
                        </button>
                        <button type="button" className="icon-button" aria-label="日历视图">
                            <CalendarIcon />
                        </button>
                        <button type="button" className="icon-button" aria-label="新增任务" onClick={onCreateTaskClick}>
                            <PlusIcon />
                        </button>
                    </div>
                </div>

                <div className="page-a-task-area">
                    {showTaskCards && displayMode === 'todo' ? (
                        <div className="task-card-scroll">
                            <div className="task-card-list">
                                {taskCards.map((card) => (
                                    <SwipeableTaskCard
                                        key={card.id}
                                        card={card}
                                        isOpen={openSwipeTaskId === card.id}
                                        onOpen={() => setOpenSwipeTaskId(card.id)}
                                        onClose={() => setOpenSwipeTaskId((current) => (current === card.id ? null : current))}
                                        onEdit={(id) => onEditTask(id)}
                                        onDelete={(id) => {
                                            onDeleteTask(id);
                                            setOpenSwipeTaskId((current) => (current === id ? null : current));
                                        }}
                                    />
                                ))}
                            </div>
                        </div>
                    ) : showScheduleScene ? (
                        <div className="schedule-scene">
                            <div className="schedule-rail" aria-hidden="true">
                                <span className="schedule-hour" style={{ top: 0 }}>
                                    08:00
                                </span>
                                <span className="schedule-hour" style={{ top: 60 }}>
                                    09:00
                                </span>
                                <span className="schedule-hour" style={{ top: 120 }}>
                                    10:00
                                </span>
                                <span className="schedule-hour" style={{ top: 180 }}>
                                    11:00
                                </span>
                                <span className="schedule-now-pill" style={{ top: 225 }}>
                                    11:50
                                </span>
                                <span className="schedule-hour" style={{ top: 288 }}>
                                    13:00
                                </span>
                            </div>

                            <div className="schedule-card-list">
                                {scheduleCards.map((card) => (
                                    <article key={card.title} className={`task-card schedule-card ${card.variant} tone-${card.tone}`}>
                                        <div className="task-card-icon schedule-task-icon">
                                            <TimeDot />
                                        </div>

                                        <div className="task-card-copy schedule-copy">
                                            <h2>{card.title}</h2>
                                            {card.subtitle ? <p>{card.subtitle}</p> : null}
                                            <div className="schedule-time-row">
                                                <TimeDot />
                                                <span>{card.timeRange}</span>
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="page-a-empty-hint is-visible">点击右上角 + 号以创建任务~</div>
                    )}
                </div>
            </div>
        </section>
    );
}
