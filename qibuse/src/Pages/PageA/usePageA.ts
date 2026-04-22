import { useMemo, useState } from 'react';
import { useTasks } from '../../TaskContext';

export type DisplayMode = 'todo' | 'schedule';

export type CalendarCell = {
    day: number | null;
    hasDot: boolean;
    isPlaceholder: boolean;
    isSelected: boolean;
};

export type CardTone = 'sand' | 'lavender' | 'rose' | 'ice';

export type TaskCard = {
    id: string;
    completed?: boolean;
    subtitle?: string;
    title: string;
    tone: CardTone;
};

export type ScheduleCard = {
    subtitle?: string;
    timeRange: string;
    title: string;
    tone: CardTone;
    variant: 'large' | 'compact';
};

const WEEKDAY_LABELS = ['日', '一', '二', '三', '四', '五', '六'];
const MARKED_DAYS = new Set([7, 9, 10, 16]);
const DEFAULT_SELECTED_DAY = 7;

const DEMO_SCHEDULE_CARDS: ScheduleCard[] = [
    {
        title: '英语阅读',
        subtitle: '周五课上要检查',
        timeRange: '8:00-10:00',
        tone: 'ice',
        variant: 'large',
    },
    {
        title: '高数作业',
        subtitle: '',
        timeRange: '10:15-12:00',
        tone: 'ice',
        variant: 'large',
    },
    {
        title: '看书',
        subtitle: '',
        timeRange: '12:15-13:00',
        tone: 'ice',
        variant: 'compact',
    },
];

function formatMonthLabel(date: Date) {
    return `${date.getFullYear()}年${date.getMonth() + 1}月`;
}

function toTaskCard(id: string, title: string, subtitle: string, tone: CardTone, completed?: boolean): TaskCard {
    return {
        id,
        title,
        subtitle,
        tone,
        completed,
    };
}

export function usePageA() {
    const { tasks } = useTasks();
    const [selectedDate, setSelectedDate] = useState(DEFAULT_SELECTED_DAY);
    const [displayMode, setDisplayMode] = useState<DisplayMode>('todo');

    const today = useMemo(() => new Date(), []);
    const monthLabel = useMemo(() => formatMonthLabel(today), [today]);
    const completedCount = 8;

    const calendarDays = useMemo<CalendarCell[]>(() => {
        const year = today.getFullYear();
        const month = today.getMonth();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const leadingEmptyCount = new Date(year, month, 1).getDay();
        const cells: CalendarCell[] = Array.from({ length: leadingEmptyCount }, () => ({
            day: null,
            hasDot: false,
            isPlaceholder: true,
            isSelected: false,
        }));

        for (let day = 1; day <= daysInMonth; day += 1) {
            cells.push({
                day,
                hasDot: MARKED_DAYS.has(day),
                isPlaceholder: false,
                isSelected: day === selectedDate,
            });
        }

        return cells;
    }, [selectedDate, today]);

    const taskCards = useMemo<TaskCard[]>(() => {
        const relevantTasks = tasks.filter((task) => (selectedDate === 7 ? task.kind === 'demo' : task.kind === 'user'));
        return relevantTasks.map((task) => toTaskCard(task.id, task.title, task.remark, task.tone, task.completed));
    }, [selectedDate, tasks]);

    const scheduleCards = useMemo<ScheduleCard[]>(() => DEMO_SCHEDULE_CARDS, []);

    return {
        calendarDays,
        completedCount,
        displayMode,
        monthLabel,
        scheduleCards,
        selectedDate,
        setDisplayMode,
        setSelectedDate,
        taskCards,
        weekdayLabels: WEEKDAY_LABELS,
    };
}
