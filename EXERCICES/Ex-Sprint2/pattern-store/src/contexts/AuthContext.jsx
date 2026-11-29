import { createContext, useContext, useReducer, useCallback, useMemo } from "react";

function authReducer(state, action) {
    switch (action.type) {
        case "LOGIN":
            return { ...state, user: action.payload };
        case "LOGOUT":
            return { ...state, user: null };
        default:
            return state;
    }
}

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [state, dispatch] = useReducer(authReducer, { user: null });

    const login = useCallback((user) => {
        dispatch({ type: "LOGIN", payload: user });
    }, []);

    const logout = useCallback(() => {
        dispatch({ type: "LOGOUT" });
    }, []);

    const value = useMemo(
        () => ({ user: state.user, login, logout }),
        [state.user, login, logout]
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth doit être utilisé dans un AuthProvider");
    }
    return context;
}