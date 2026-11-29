import { useReducer } from "react";
import { initialFetchState, fetchReducer } from "../reducers/fetchReducer";

export default function UserFetcher() {
    const [state, dispatch] = useReducer(fetchReducer, initialFetchState);
    const { status, data, error } = state

    const fetchUser = () => {
        dispatch({ type: "FETCH_START" });

        setTimeout(() => {
            if (Math.random() > 0.5) {
                dispatch({
                    type: "FETCH_SUCCESS",
                    payload: { name: "Charlotte Queijo", email: "charlotte@example.com" },
             });
            } else {
                dispatch({ type: "FETCH_ERROR", payload: "Impossible de récupérer l'utilisateur." });
            }
        }, 1500);
    };

  return (
    <div>
      <button onClick={fetchUser} disabled={status === "loading"}>Récupérer un utilisateur</button>
      {status === "idle" && <p>Cliquez sur le bouton pour charger un utilisateur.</p>}
      {status === "loading" && <p>Chargement...</p>}
      {status === "error" && <p className="error">{error}</p>}
      {status === "success" && (
        <div>
            <p><strong>Nom :</strong> {data.name}</p>
            <p><strong>Email :</strong> {data.email}</p>
        </div>
      )}
    </div>
  );
}