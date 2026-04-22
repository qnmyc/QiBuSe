import { usePageE } from './usePageE';

export default function PageE() {
    const { title, description } = usePageE();

    return (
        <div className="page-e-container">
            <p>{`${title}：${description}`}</p>
        </div>
    );
}
