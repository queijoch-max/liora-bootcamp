export const initialToastState = {
    isVisible: false,
    message: "",
};

export function toastReducer(state, action) {
    switch (action.type) {
        case "SHOW_TOAST":
            return { ...state, isVisible: true, message: action.payload };

        case "HIDE_TOAST":
            return { ...state, isVisible: false, message: "" };

        default:
            return state;
    }
}