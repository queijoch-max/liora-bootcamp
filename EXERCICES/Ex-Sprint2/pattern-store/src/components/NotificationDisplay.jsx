import { useNotification } from "../contexts/NotificationContext";

export default function NotificationDisplay() {
    const { message, type, hideNotification } = useNotification();

    if (!message) return null;

    return (
        <div className={`notification ${type}`}>
            <p>{message}</p>
            <button onClick={hideNotification}>X</button>
        </div>
    );
}