import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent } from 'react';
import './App.css';
import { NavigationProvider, useNavigation } from './NavigationContext';
import type { PageId } from './NavigationContext';
import PageA from './Pages/PageA';
import PageB from './Pages/PageB';
import PageC from './Pages/PageC';
import PageD from './Pages/PageD';
import PageE from './Pages/PageE';
import { TagProvider } from './TagContext';
import { useTasks, type Task } from './TaskContext';

type NavIconName = 'play' | 'list' | 'chart' | 'chat' | 'user';
type TaskTool = 'clock' | 'grid' | 'note';
type SimplifyMethodId = 'minimal' | 'split';

type TagOption = {
    id: string;
    label: string;
    color: string;
};

const TAG_OPTIONS: TagOption[] = [
    { id: 'tag-1', label: '标签1', color: '#57d4ee' },
    { id: 'tag-2', label: '标签2', color: '#7bd87b' },
    { id: 'tag-3', label: '标签3', color: '#ffbf3f' },
    { id: 'tag-4', label: '标签4', color: '#a78bfa' },
    { id: 'tag-5', label: '标签5', color: '#ff8bd4' },
    { id: 'tag-6', label: '标签6', color: '#ff7a7a' },
];

const SIMPLIFY_METHODS: Array<{ id: SimplifyMethodId; label: string }> = [
    { id: 'minimal', label: '最小行动' },
    { id: 'split', label: '分步拆解' },
];

const SIMPLIFY_STEPS = ['走到书桌旁', '打开电脑', '打开专业软件', '找参考', '开始做作业'];

const MODAL_CLOSE_DURATION = 240;
const TAG_MENU_CLOSE_DURATION = 180;
const KEYBOARD_CLOSE_DURATION = 240;

function NavIcon({ name }: { name: NavIconName }) {
    switch (name) {
        case 'play':
            return (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M9 7.5v9l8-4.5-8-4.5Z" fill="currentColor" />
                </svg>
            );
        case 'list':
            return (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6 8h12M6 12h12M6 16h12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
            );
        case 'chart':
            return (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6 17.5V13M12 17.5V8M18 17.5V11" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
            );
        case 'chat':
            return (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 6.8h14a1.5 1.5 0 0 1 1.5 1.5v6.4a1.5 1.5 0 0 1-1.5 1.5H12l-3.8 3v-3H5A1.5 1.5 0 0 1 3.5 14V8.3A1.5 1.5 0 0 1 5 6.8Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                </svg>
            );
        case 'user':
            return (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="9" r="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
                    <path d="M6.5 19.2c.9-3 3.1-4.7 5.5-4.7s4.6 1.7 5.5 4.7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
            );
    }
}

function PageContent({
    onCreateTaskClick,
    onEditTask,
    onDeleteTask,
}: {
    onCreateTaskClick: () => void;
    onEditTask: (id: string) => void;
    onDeleteTask: (id: string) => void;
}) {
    const { activePage } = useNavigation();

    return (
        <div className="page-container">
            {activePage === 'page1' && <PageA onCreateTaskClick={onCreateTaskClick} onEditTask={onEditTask} onDeleteTask={onDeleteTask} />}
            {activePage === 'page2' && <PageB />}
            {activePage === 'page3' && <PageC />}
            {activePage === 'page4' && <PageD />}
            {activePage === 'page5' && <PageE />}
        </div>
    );
}

function BottomNav({ onNavigate }: { onNavigate: (id: PageId) => void }) {
    const { activePage } = useNavigation();

    const navItems: Array<{ id: PageId; icon: NavIconName }> = [
        { id: 'page1', icon: 'play' },
        { id: 'page2', icon: 'list' },
        { id: 'page3', icon: 'chart' },
        { id: 'page4', icon: 'chat' },
        { id: 'page5', icon: 'user' },
    ];

    return (
        <nav className="bottom-nav" aria-label="底部导航">
            {navItems.map(({ id, icon }) => (
                <button
                    key={id}
                    type="button"
                    className={`nav-item ${activePage === id ? 'active' : ''}`}
                    onClick={() => onNavigate(id)}
                    aria-label={`切换到${id}`}
                    aria-pressed={activePage === id}
                >
                    <NavIcon name={icon} />
                </button>
            ))}
        </nav>
    );
}

function ClockIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <path d="M12 7.8v4.7l3.2 2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function GridIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="4" y="4" width="6" height="6" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <rect x="14" y="4" width="6" height="6" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <rect x="4" y="14" width="6" height="6" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <rect x="14" y="14" width="6" height="6" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        </svg>
    );
}

function NumberIcon() {
    return <span className="task-modal-number">1</span>;
}

function KeyboardKey({ label, wide = false, active = false }: { label: string; wide?: boolean; active?: boolean }) {
    return (
        <div className={`task-modal-key ${wide ? 'is-wide' : ''} ${active ? 'is-active' : ''}`} aria-hidden="true">
            {label}
        </div>
    );
}

function CheckIcon({ checked }: { checked: boolean }) {
    return (
        <span className={`task-modal-check-icon ${checked ? 'is-checked' : ''}`} aria-hidden="true">
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" fill="currentColor" />
                {checked ? <path d="M7.5 12.2 10.5 15l6-7" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /> : null}
            </svg>
        </span>
    );
}

function TaskModal({ open, task, onClose }: { open: boolean; task: Task | null; onClose: () => void }) {
    const { addTask, updateTask } = useTasks();
    const [title, setTitle] = useState('');
    const [note, setNote] = useState('');
    const [activeTool, setActiveTool] = useState<TaskTool | null>(null);
    const [selectedTagId, setSelectedTagId] = useState<string | null>(null);
    const [selectedMethodIds, setSelectedMethodIds] = useState<SimplifyMethodId[]>([]);
    const [isClosing, setIsClosing] = useState(false);
    const [isTagMenuOpen, setIsTagMenuOpen] = useState(false);
    const [isTagMenuClosing, setIsTagMenuClosing] = useState(false);
    const [tagMenuPosition, setTagMenuPosition] = useState({ top: 0, left: 0 });
    const [isSimplifyVisible, setIsSimplifyVisible] = useState(false);
    const [isSimplifyTypingStarted, setIsSimplifyTypingStarted] = useState(false);
    const [isInputFocused, setIsInputFocused] = useState(false);
    const [typedSteps, setTypedSteps] = useState<string[]>([]);
    const [visibleStepCount, setVisibleStepCount] = useState(0);
    const [isKeyboardMounted, setIsKeyboardMounted] = useState(false);
    const [isKeyboardClosing, setIsKeyboardClosing] = useState(false);
    const titleRef = useRef<HTMLTextAreaElement | null>(null);
    const noteRef = useRef<HTMLInputElement | null>(null);
    const sheetRef = useRef<HTMLElement | null>(null);
    const scrollAreaRef = useRef<HTMLDivElement | null>(null);
    const tagTriggerRef = useRef<HTMLButtonElement | null>(null);
    const closeTimerRef = useRef<number | null>(null);
    const tagMenuTimerRef = useRef<number | null>(null);
    const keyboardTimerRef = useRef<number | null>(null);
    const simplifyTimersRef = useRef<number[]>([]);

    const hasContent = title.trim().length > 0 || note.trim().length > 0;
    const selectedTag = useMemo(() => TAG_OPTIONS.find((option) => option.id === selectedTagId) ?? null, [selectedTagId]);
    const isMethodChecked = useCallback((methodId: SimplifyMethodId) => selectedMethodIds.includes(methodId), [selectedMethodIds]);
    const shouldShowKeyboard = isInputFocused || isSimplifyVisible || isSimplifyTypingStarted || isTagMenuOpen;

    const clearCloseTimer = useCallback(() => {
        if (closeTimerRef.current !== null) {
            window.clearTimeout(closeTimerRef.current);
            closeTimerRef.current = null;
        }
    }, []);

    const clearTagMenuTimer = useCallback(() => {
        if (tagMenuTimerRef.current !== null) {
            window.clearTimeout(tagMenuTimerRef.current);
            tagMenuTimerRef.current = null;
        }
    }, []);

    const clearKeyboardTimer = useCallback(() => {
        if (keyboardTimerRef.current !== null) {
            window.clearTimeout(keyboardTimerRef.current);
            keyboardTimerRef.current = null;
        }
    }, []);

    const clearSimplifyTimers = useCallback(() => {
        simplifyTimersRef.current.forEach((timer) => window.clearTimeout(timer));
        simplifyTimersRef.current = [];
    }, []);

    const syncInputFocus = useCallback(() => {
        window.setTimeout(() => {
            const activeElement = document.activeElement;
            setIsInputFocused(activeElement === titleRef.current || activeElement === noteRef.current);
        }, 0);
    }, []);

    const closeTagMenu = useCallback(() => {
        if (!isTagMenuOpen || isTagMenuClosing) {
            return;
        }

        setIsTagMenuClosing(true);
        clearTagMenuTimer();
        tagMenuTimerRef.current = window.setTimeout(() => {
            setIsTagMenuOpen(false);
            setIsTagMenuClosing(false);
            tagMenuTimerRef.current = null;
        }, TAG_MENU_CLOSE_DURATION);
    }, [clearTagMenuTimer, isTagMenuClosing, isTagMenuOpen]);

    const resetComposer = useCallback(() => {
        setTitle('');
        setNote('');
        setActiveTool(null);
        setSelectedTagId(null);
        setSelectedMethodIds([]);
        setIsSimplifyVisible(false);
        setIsSimplifyTypingStarted(false);
        setIsInputFocused(false);
        setTypedSteps([]);
        setVisibleStepCount(0);
        setIsTagMenuOpen(false);
        setIsTagMenuClosing(false);
        setTagMenuPosition({ top: 0, left: 0 });
        setIsClosing(false);
        setIsKeyboardMounted(false);
        setIsKeyboardClosing(false);
    }, []);

    const syncComposerFromTask = useCallback(
        (sourceTask: Task | null) => {
            setTitle(sourceTask?.title ?? '');
            setNote(sourceTask?.remark ?? '');
            setActiveTool(sourceTask?.activeTool ?? null);
            setSelectedTagId(sourceTask?.selectedTagId ?? sourceTask?.tagIds?.[0] ?? null);
            setSelectedMethodIds((sourceTask?.selectedMethodIds ? [...sourceTask.selectedMethodIds] : []) as SimplifyMethodId[]);
            setIsSimplifyVisible(Boolean(sourceTask?.simplifyVisible));
            setIsSimplifyTypingStarted(Boolean(sourceTask?.simplifyTypingStarted));
            setTypedSteps(sourceTask?.simplifyTypedSteps ? [...sourceTask.simplifyTypedSteps] : []);
            setVisibleStepCount(sourceTask?.simplifyVisibleStepCount ?? 0);
            setIsTagMenuOpen(false);
            setIsTagMenuClosing(false);
            setTagMenuPosition({ top: 0, left: 0 });
            setIsInputFocused(false);
            setIsKeyboardMounted(false);
            setIsKeyboardClosing(false);
            setIsClosing(false);
        },
        [],
    );

    const requestClose = useCallback(() => {
        if (isClosing) {
            return;
        }

        closeTagMenu();
        if (isKeyboardMounted) {
            setIsKeyboardClosing(true);
        }
        clearKeyboardTimer();
        setIsClosing(true);
        clearCloseTimer();
        closeTimerRef.current = window.setTimeout(() => {
            onClose();
            resetComposer();
            closeTimerRef.current = null;
        }, MODAL_CLOSE_DURATION);
    }, [clearCloseTimer, clearKeyboardTimer, closeTagMenu, isClosing, isKeyboardMounted, onClose, resetComposer]);

    const openTagMenu = useCallback(() => {
        if (isClosing) {
            return;
        }

        const sheet = sheetRef.current;
        const trigger = tagTriggerRef.current;

        if (!sheet || !trigger) {
            setIsTagMenuOpen(true);
            setIsTagMenuClosing(false);
            return;
        }

        const sheetRect = sheet.getBoundingClientRect();
        const triggerRect = trigger.getBoundingClientRect();
        const menuWidth = 360;
        const menuHeight = 290;
        const margin = 12;

        const preferredLeft = Math.round(triggerRect.left - sheetRect.left);
        const left = Math.max(margin, Math.min(preferredLeft, sheetRect.width - menuWidth - margin));
        const belowTop = Math.round(triggerRect.bottom - sheetRect.top + 10);
        const aboveTop = Math.round(triggerRect.top - sheetRect.top - menuHeight - 10);
        const preferredTop = belowTop + menuHeight <= sheetRect.height - margin ? belowTop : aboveTop;
        const top = Math.max(margin, Math.min(preferredTop, sheetRect.height - menuHeight - margin));

        setTagMenuPosition({ top, left });
        setIsTagMenuOpen(true);
        setIsTagMenuClosing(false);
    }, [isClosing]);

    const toggleTagMenu = useCallback(() => {
        if (isTagMenuOpen) {
            closeTagMenu();
            return;
        }

        openTagMenu();
    }, [closeTagMenu, isTagMenuOpen, openTagMenu]);

    const handleSelectTag = useCallback(
        (option: TagOption) => {
            setSelectedTagId(option.id);
            closeTagMenu();
        },
        [closeTagMenu],
    );

    const handleDone = useCallback(() => {
        if (!hasContent) {
            return;
        }

        const fallbackTitle = title.trim() || note.trim() || '新任务';
        const now = Date.now();
        const taskId = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `task-${now}`;
        const tagId = selectedTag?.id ?? null;
        const snapshot = {
            selectedTagId: tagId,
            selectedMethodIds: [...selectedMethodIds],
            simplifyVisible: isSimplifyVisible,
            simplifyTypingStarted: isSimplifyTypingStarted,
            simplifyTypedSteps: [...typedSteps],
            simplifyVisibleStepCount: visibleStepCount,
            activeTool,
        };

        if (task) {
            updateTask(task.id, {
                title: fallbackTitle,
                remark: note.trim(),
                tagIds: tagId ? [tagId] : [],
                ...snapshot,
            });
        } else {
            addTask({
                id: taskId,
                title: fallbackTitle,
                completed: false,
                createdAt: now,
                ddl: null,
                remark: note.trim(),
                priority: 1,
                pinned: false,
                manualOrder: now,
                tagIds: tagId ? [tagId] : [],
                aiSubTasks: [],
                aiencouragement: '',
                kind: 'user',
                tone: 'lavender',
                ...snapshot,
            });
        }

        requestClose();
    }, [
        addTask,
        activeTool,
        hasContent,
        isSimplifyTypingStarted,
        isSimplifyVisible,
        note,
        requestClose,
        selectedMethodIds,
        selectedTag,
        visibleStepCount,
        task,
        title,
        typedSteps,
        updateTask,
    ]);

    const handleComposerKeyDown = useCallback(
        (event: ReactKeyboardEvent<HTMLTextAreaElement | HTMLInputElement>) => {
            if (event.key !== 'Enter') {
                return;
            }

            event.preventDefault();
            if (!isSimplifyVisible) {
                setIsSimplifyVisible(true);
                return;
            }

            if (!isSimplifyTypingStarted) {
                setIsSimplifyTypingStarted(true);
            }
        },
        [isSimplifyTypingStarted, isSimplifyVisible],
    );

    useEffect(() => {
        if (!open) {
            return;
        }

        setIsClosing(false);
        syncComposerFromTask(task);
        const focusTimer = window.setTimeout(() => {
            titleRef.current?.focus({ preventScroll: true });
            setIsInputFocused(true);
        }, 0);

        return () => window.clearTimeout(focusTimer);
    }, [open, syncComposerFromTask, task]);

    useEffect(() => {
        if (!open) {
            return;
        }

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                requestClose();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [open, requestClose]);

    useEffect(() => {
        return () => {
            clearCloseTimer();
            clearTagMenuTimer();
            clearKeyboardTimer();
            clearSimplifyTimers();
        };
    }, [clearCloseTimer, clearKeyboardTimer, clearSimplifyTimers, clearTagMenuTimer]);

    useEffect(() => {
        if (!shouldShowKeyboard) {
            if (!isKeyboardMounted) {
                return;
            }

            setIsKeyboardClosing(true);
            clearKeyboardTimer();
            keyboardTimerRef.current = window.setTimeout(() => {
                setIsKeyboardMounted(false);
                setIsKeyboardClosing(false);
                keyboardTimerRef.current = null;
            }, KEYBOARD_CLOSE_DURATION);
            return;
        }

        setIsKeyboardMounted(true);
        setIsKeyboardClosing(false);
    }, [clearKeyboardTimer, isKeyboardMounted, shouldShowKeyboard]);

    useEffect(() => {
        clearSimplifyTimers();
        if (!isSimplifyTypingStarted) {
            setTypedSteps([]);
            setVisibleStepCount(0);
            return;
        }

        setTypedSteps(Array(SIMPLIFY_STEPS.length).fill(''));
        setVisibleStepCount(0);

        let delay = 120;
        SIMPLIFY_STEPS.forEach((step, stepIndex) => {
            simplifyTimersRef.current.push(
                window.setTimeout(() => {
                    setVisibleStepCount((current) => Math.max(current, stepIndex + 1));
                }, delay),
            );

            for (let charIndex = 1; charIndex <= step.length; charIndex += 1) {
                const currentStep = step;
                const currentCharIndex = charIndex;

                simplifyTimersRef.current.push(
                    window.setTimeout(() => {
                        setTypedSteps((current) => {
                            const next = current.length === SIMPLIFY_STEPS.length ? [...current] : Array(SIMPLIFY_STEPS.length).fill('');
                            next[stepIndex] = currentStep.slice(0, currentCharIndex);
                            return next;
                        });
                    }, delay),
                );

                delay += 60;
            }

            delay += 300;
        });
    }, [clearSimplifyTimers, isSimplifyTypingStarted]);

    useEffect(() => {
        if (!isSimplifyVisible && !isSimplifyTypingStarted) {
            return;
        }

        window.requestAnimationFrame(() => {
            scrollAreaRef.current?.scrollTo({
                top: scrollAreaRef.current.scrollHeight,
                behavior: 'auto',
            });
        });
    }, [isSimplifyTypingStarted, isSimplifyVisible, visibleStepCount]);

    const renderKeyboard = () => {
        if (!isKeyboardMounted) {
            return null;
        }

        return (
            <div className={`task-modal-keyboard ${isKeyboardClosing ? 'is-closing' : ''}`} aria-hidden="true">
                <div className="task-modal-keyboard-row">
                    <KeyboardKey label="q" />
                    <KeyboardKey label="w" />
                    <KeyboardKey label="e" />
                    <KeyboardKey label="r" />
                    <KeyboardKey label="t" />
                    <KeyboardKey label="y" />
                    <KeyboardKey label="u" />
                    <KeyboardKey label="i" />
                    <KeyboardKey label="o" />
                    <KeyboardKey label="p" />
                </div>
                <div className="task-modal-keyboard-row">
                    <KeyboardKey label="a" />
                    <KeyboardKey label="s" />
                    <KeyboardKey label="d" />
                    <KeyboardKey label="f" />
                    <KeyboardKey label="g" />
                    <KeyboardKey label="h" />
                    <KeyboardKey label="j" />
                    <KeyboardKey label="k" />
                    <KeyboardKey label="l" />
                </div>
                <div className="task-modal-keyboard-row">
                    <KeyboardKey label="shift" wide />
                    <KeyboardKey label="z" />
                    <KeyboardKey label="x" />
                    <KeyboardKey label="c" />
                    <KeyboardKey label="v" />
                    <KeyboardKey label="b" />
                    <KeyboardKey label="n" />
                    <KeyboardKey label="m" />
                    <KeyboardKey label="⌫" wide />
                </div>
                <div className="task-modal-keyboard-row">
                    <KeyboardKey label="123" wide />
                    <KeyboardKey label="😊" />
                    <KeyboardKey label="空格" wide />
                    <KeyboardKey label="拼" />
                    <KeyboardKey label="↑" wide active />
                </div>
            </div>
        );
    };

    if (!open) {
        return null;
    }

    return (
        <div className={`task-modal-backdrop ${isClosing ? 'is-closing' : ''}`} role="presentation" onClick={requestClose}>
            <section
                ref={sheetRef}
                className={`task-modal-sheet ${isClosing ? 'is-closing' : ''}`}
                role="dialog"
                aria-modal="true"
                aria-label="添加任务"
                onClick={(event) => event.stopPropagation()}
            >
                <div className="task-modal-body">
                    <h2 className="task-modal-title">添加任务</h2>

                    <div className="task-modal-main">
                        <div className="task-modal-scroll-area" ref={scrollAreaRef}>
                            <div className="task-modal-editor">
                                <textarea
                                    ref={titleRef}
                                    className="task-modal-title-input"
                                    value={title}
                                    onChange={(event) => setTitle(event.target.value)}
                                    onKeyDown={handleComposerKeyDown}
                                    onFocus={syncInputFocus}
                                    onBlur={syncInputFocus}
                                    placeholder="今天要完成什么任务呢~"
                                    rows={2}
                                    aria-label="任务标题"
                                />

                                <div className="task-modal-divider" aria-hidden="true" />

                                {isSimplifyVisible ? (
                                    <section className="task-modal-simplify-panel" aria-label="勾选简化方法">
                                        <div className="task-modal-simplify-options">
                                            {SIMPLIFY_METHODS.map((method) => {
                                                const checked = isMethodChecked(method.id);
                                                return (
                                                    <button
                                                        key={method.id}
                                                        type="button"
                                                        className={`task-modal-simplify-option ${checked ? 'is-checked' : ''}`}
                                                        onMouseDown={(event) => event.preventDefault()}
                                                        onClick={() => {
                                                            setSelectedMethodIds((current) =>
                                                                current.includes(method.id)
                                                                    ? current.filter((item) => item !== method.id)
                                                                    : [...current, method.id],
                                                            );
                                                        }}
                                                        aria-pressed={checked}
                                                    >
                                                        <CheckIcon checked={checked} />
                                                        <span className="task-modal-simplify-label">{method.label}</span>
                                                    </button>
                                                );
                                            })}
                                        </div>

                                        <p className="task-modal-simplify-hint">勾选简化方法 按回车以开始简化</p>

                                        <div className="task-modal-simplify-list" aria-label="简化步骤">
                                            {SIMPLIFY_STEPS.slice(0, visibleStepCount).map((step, index) => (
                                                <div key={`${step}-${index}`} className="task-modal-simplify-step">
                                                    <div className="task-modal-simplify-timeline" aria-hidden="true">
                                                        <span className="task-modal-simplify-dot" />
                                                        {index < visibleStepCount - 1 ? <span className="task-modal-simplify-line" /> : null}
                                                    </div>
                                                    <div className="task-modal-simplify-text">{typedSteps[index] ?? ''}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </section>
                                ) : null}

                                <button
                                    ref={tagTriggerRef}
                                    type="button"
                                    className="task-modal-tag-trigger"
                                    onMouseDown={(event) => event.preventDefault()}
                                    onClick={toggleTagMenu}
                                    aria-expanded={isTagMenuOpen}
                                    aria-haspopup="menu"
                                    aria-label="选择标签"
                                >
                                    {selectedTag ? (
                                        <>
                                            <span className="task-modal-tag-dot" style={{ backgroundColor: selectedTag.color }} aria-hidden="true" />
                                            <span className="task-modal-tag-text">{selectedTag.label}</span>
                                        </>
                                    ) : (
                                        <span className="task-modal-tag-placeholder">选择标签</span>
                                    )}
                                </button>

                                <div className="task-modal-divider" aria-hidden="true" />

                                <input
                                    ref={noteRef}
                                    className="task-modal-note-input"
                                    type="text"
                                    value={note}
                                    onChange={(event) => setNote(event.target.value)}
                                    onKeyDown={handleComposerKeyDown}
                                    onFocus={syncInputFocus}
                                    onBlur={syncInputFocus}
                                    placeholder="输入备注"
                                    aria-label="任务备注"
                                />

                                <div className="task-modal-scroll-anchor" aria-hidden="true" />
                            </div>
                        </div>

                        <div className="task-modal-actions">
                            <div className="task-modal-tools" aria-label="任务工具">
                                <button
                                    type="button"
                                    className={`task-modal-tool-button ${activeTool === 'clock' ? 'is-active' : ''}`}
                                    onClick={() => setActiveTool('clock')}
                                    aria-pressed={activeTool === 'clock'}
                                    aria-label="时间"
                                >
                                    <ClockIcon />
                                </button>
                                <button
                                    type="button"
                                    className={`task-modal-tool-button ${activeTool === 'grid' ? 'is-active' : ''}`}
                                    onClick={() => setActiveTool('grid')}
                                    aria-pressed={activeTool === 'grid'}
                                    aria-label="分类"
                                >
                                    <GridIcon />
                                </button>
                                <button
                                    type="button"
                                    className={`task-modal-tool-button task-modal-number-button ${activeTool === 'note' ? 'is-active' : ''}`}
                                    onClick={() => setActiveTool('note')}
                                    aria-pressed={activeTool === 'note'}
                                    aria-label="序号"
                                >
                                    <NumberIcon />
                                </button>
                            </div>

                            <button type="button" className="task-modal-done-button" onClick={handleDone} disabled={!hasContent}>
                                完成
                            </button>
                        </div>
                    </div>
                </div>

                {isTagMenuOpen ? (
                    <div
                        className={`task-modal-tag-popover ${isTagMenuClosing ? 'is-closing' : ''}`}
                        style={{ top: `${tagMenuPosition.top}px`, left: `${tagMenuPosition.left}px` }}
                        role="menu"
                        aria-label="选择标签"
                        onClick={(event) => event.stopPropagation()}
                    >
                        {TAG_OPTIONS.map((option) => (
                            <button
                                key={option.id}
                                type="button"
                                className="task-modal-tag-option"
                                role="menuitem"
                                onClick={() => handleSelectTag(option)}
                            >
                                <span className="task-modal-tag-dot" style={{ backgroundColor: option.color }} aria-hidden="true" />
                                <span className="task-modal-tag-text">{option.label}</span>
                            </button>
                        ))}
                    </div>
                ) : null}

                {renderKeyboard()}
            </section>
        </div>
    );
}

function AppShell() {
    const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
    const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
    const { activePage, setActivePage } = useNavigation();
    const { tasks, removeTask } = useTasks();
    const editingTask = useMemo(() => tasks.find((item) => item.id === editingTaskId) ?? null, [editingTaskId, tasks]);

    const handleNavigate = (id: PageId) => {
        if (id !== 'page1') {
            setIsTaskModalOpen(false);
            setEditingTaskId(null);
        }
        setActivePage(id);
    };

    const handleCreateTaskClick = useCallback(() => {
        setEditingTaskId(null);
        setIsTaskModalOpen(true);
    }, []);

    const handleEditTask = useCallback((id: string) => {
        setEditingTaskId(id);
        setIsTaskModalOpen(true);
    }, []);

    const handleDeleteTask = useCallback(
        (id: string) => {
            removeTask(id);
            setEditingTaskId((current) => (current === id ? null : current));
        },
        [removeTask],
    );

    useEffect(() => {
        if (editingTaskId && !editingTask) {
            setEditingTaskId(null);
            setIsTaskModalOpen(false);
        }
    }, [editingTask, editingTaskId]);

    const handleTaskModalClose = useCallback(() => {
        setIsTaskModalOpen(false);
        setEditingTaskId(null);
    }, []);

    return (
        <main className="app-shell">
            <div className="iphone-frame" aria-label="iPhone 16 mock frame">
                <PageContent onCreateTaskClick={handleCreateTaskClick} onEditTask={handleEditTask} onDeleteTask={handleDeleteTask} />
                <BottomNav onNavigate={handleNavigate} />
                <TaskModal open={activePage === 'page1' && isTaskModalOpen} task={editingTask} onClose={handleTaskModalClose} />
            </div>
        </main>
    );
}

function App() {
    return (
        <TagProvider>
            <NavigationProvider>
                <AppShell />
            </NavigationProvider>
        </TagProvider>
    );
}

export default App;
