import { usePageD } from './usePageD';

export default function PageD() {
    const { title, description } = usePageD();

    return (
        <div className="page-d-container">
            <p>{`${title}：${description}`}</p>
        </div>
    );
}
