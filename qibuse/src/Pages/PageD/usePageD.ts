import { useCallback } from 'react';
import { useNavigation } from '../../NavigationContext';

export function usePageD() {
    const { setActivePage } = useNavigation();

    const goToNextPage = useCallback(() => {
        setActivePage('page5');
    }, [setActivePage]);

    return {
        title: '这是 Page D 的页面骨架',
        description: '页面 D 已经独立成页。',
        goToNextPage,
    };
}
