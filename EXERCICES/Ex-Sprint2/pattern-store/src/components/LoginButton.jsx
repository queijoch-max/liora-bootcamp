import { useAuth } from "../contexts/AuthContext";

export default function LoginButton() {
    const { user, login, logout } = useAuth();

    if (user) {
        return (
            <div>
                <p>Bonjour <strong>{user.name}</strong></p>
                <button onClick={logout}>Déconnexion</button>
            </div>
        );
    }

    return <button onClick={() => login ({ name: "Alice" })}>Connexion</button>
}