import { useNotification } from "../contexts/NotificationContext";

export default function TriggerButton() {
    const { showNotification } = useNotification();

    return (
        <div>
            <button onClick={() => showNotification("Ceci est une information.", "info")}>Info</button>
            <button onClick={() => showNotification("Enregistrement réussi", "success")}>Succès</button>
            <button onClick={() => showNotification("Une erreur est survenu.", "error")}>Erreur</button>
        </div>
    );
}