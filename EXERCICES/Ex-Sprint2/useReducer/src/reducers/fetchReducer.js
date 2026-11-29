export const initialFetchState = {
    status: "idle",
    data: null,
    error: null,
};

export function fetchReducer(state, action) {
    switch (action.type) {
        case "FETCH_START":
            return { ...state, status: "loading", data: null, error: null };

        case "FETCH_SUCCESS":
            return { ...state, status: "success", data: action.payload };

        case "FETCH_ERROR":
            return { ...state, status: "error", error: action.payload};
        
        default:
            return state;
    }
}