import { useReducer } from "react";
import { initialState, formReducer } from "../reducers/formReducer";

export default function StepForm() {
    const [state, dispatch] = useReducer(formReducer, initialState);
    const { step, username, email, password, confirmPassword, error, isSubmitted } = state;

    const handleChange = (event) => {
        dispatch({ type: "SET_FIELD", field: event.target.name, value: event.target.value });
    };

    const handleNext = () => {
        if (step === 1 && (!username || !email)) {
            dispatch({ type: "SET_ERROR", payload: "Tous les champs sont requis." });
            return;
        }
        if (step === 2 && (password.length < 6 || password !== confirmPassword)) {
            dispatch({ type: "SET_ERROR", payload: "Mot de passe invalide ou non confirmé." });
            return;
        }
        dispatch({ type: "NEXT_STEP" });
    };

    const handleSubmit = () => {
        console.log("Données soumises :", state);
        dispatch({ type: "SUBMIT" });
    };

    if (isSubmitted) {
        return (
            <div className="step-form">
                <h2>Inscription réussie !</h2>
                <p>Bienvenue <strong>{username}</strong>. Un email a été envoyé à {email}.</p>
                <button onClick={() => dispatch ({ type: "RESET" })}>Nouvelle inscription</button>
            </div>
        );
    }

    return (
        <div className="step-form">
            <h2>Inscription - Etape {step} / 3</h2>
            {error && <p className="error">{error}</p>}
            {step === 1 && (
                <>
                <input
                    type="text"
                    name="username"
                    placeholder="Nom d'utilisateur"
                    value={username}
                    onChange={handleChange}
                />
                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={email}
                    onChange={handleChange}
                />
                </>
            )}

            {step === 2 && (
                <>
                <input
                    type="password"
                    name="password"
                    placeholder="Mot de passe (6 caractères minimum)"
                    value={password}
                    onChange={handleChange}
                />
                <input
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirmer le mot de passe"
                    value={confirmPassword}
                    onChange={handleChange}
                />
                </>
            )}

            {step === 3 && (
                <div>
                    <h4>Vérifiez vos informations :</h4>
                    <p><strong>Nom :</strong> {username}</p>
                    <p><strong>Email :</strong> {email}</p>
                </div>
            )}

            <div className="buttons">
                {step > 1 && (
                    <button onClick={() => dispatch ({ type: "PREV_STEP" })}>Retour</button>
                )}
                {step < 3 ? (
                    <button onClick={handleNext}>Suivant</button>
                ) : (
                    <button onClick={handleSubmit}>Confirmer</button>
                )}
            </div>
        </div>
    );
}