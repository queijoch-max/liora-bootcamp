export const initialState = {
    step: 1,
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    error: null,
    isSubmitted: false,
};

export function formReducer(state, action) {
    switch (action.type) {
        case "SET_FIELD":
            return { ...state, [action.field]: action.value };

        case "NEXT_STEP":
            return { ...state, step: state.step +1, error: null };

        case "PREV_STEP":
            return { ...state, step: state.step -1, error: null };

        case "SET_ERROR":
            return { ...state, error: action.payload };
        
        case "SUBMIT":
            return { ...state, isSubmitted: true };

        case "RESET":
            return initialState;

        default:
            return state;
    }
}