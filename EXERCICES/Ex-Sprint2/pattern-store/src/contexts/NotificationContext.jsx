import { createContext, useContext, useReducer, useCallback, useMemo, useEffect } from "react";

const initialState = { message: null, type: "info" };

function notificationReducer(state, action) {
    switch (action.type) {
        case "SHOW_NOTIFICATION":
            return { ...state, message: action.payload.message, type: action.payload.type };
        case "HIDE_NOTIFICATION":
            return { ...state, message: null };
        default:
            return state;
    }
}

const NotificationContext = createContext(null);

export function NotificationProvider({ children }) {
    const [state, dispatch] = useReducer(notificationReducer, initialState);

    const showNotification = useCallback((message, type = "info") => {
        dispatch({ type: "SHOW_NOTIFICATION", payload: { message, type } });
    }, []);

    const hideNotification = useCallback(() => {
        dispatch({ type: "HIDE_NOTIFICATION" });
    }, []);

    useEffect(() => {
        if (!state.message) return;

        const timerId = setTimeout(() => {
            hideNotification();
        }, 3000);

        return () => clearTimeout(timerId);
    }, [state.message, hideNotification]);

    const value = useMemo(
        () => ({
            message: state.message,
            type: state.type,
            showNotification,
            hideNotification,
        }),
        [state.message, state.type, showNotification, hideNotification]
    );

    return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>
}

export function useNotification() {
    const context = useContext(NotificationContext);
    if (!context) {
        throw new Error("useNotification doit être utilisé dans un NotificationProvider");
    }
    return context;
}