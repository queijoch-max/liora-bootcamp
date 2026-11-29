import React, { useReducer } from 'react';
import { initialToastState, toastReducer } from '../reducers/toastReducer';

export default function ToastExample() {
    const [state, dispatch] = useReducer(toastReducer, initialToastState);
    const { isVisible, message } = state;

    const showToast = () => {
        dispatch({ type: "SHOW_TOAST", payload: "Votre profil a bien été enregistré !" });
    };

    const hideToast = () => {
        dispatch({ type: "HIDE_TOAST" });
    };

  return (
    <div>
      <button onClick={showToast}>Afficher la notification</button>

      {isVisible && (
        <div className="toast">
            <p>{message}</p>
            <button onClick={hideToast}>Fermer</button>
        </div>
      )}
    </div>
  );
}