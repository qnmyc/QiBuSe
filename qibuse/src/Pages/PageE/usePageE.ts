import { useCallback } from 'react';
import { useNavigation } from '../../NavigationContext';

export function usePageE() {
    const { setActivePage } = useNavigation();

    const goToHomePage = useCallback(() => {
        setActivePage('page1');
    }, [setActivePage]);

    return {
        title: '这是 Page E 的页面骨架',
        description: '页面 E 也已经从占位内容升级为真实页面。',
        goToHomePage,
    };
}
