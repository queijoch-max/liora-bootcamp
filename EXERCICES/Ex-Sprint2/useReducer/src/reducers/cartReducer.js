export const initialCartState = [];

export function cartReducer(state, action) {
    switch (action.type) {
        case "ADD_ITEM": {
            const existingItem = state.find((item) => item.id === action.payload.id);

            if (existingItem) {
                return state.map((item) =>
                item.id === action.payload.id ? { ...item, quantity: item.quantity +1 } : item
            );
            }

            return [...state, { ...action.payload, quantity : 1 }];
        }

        case "INCREMENT_QUANTITY":
            return state.map((item) =>
            item.id === action.payload ? { ...item, quantity: item.quantity +1 } : item
        );

        case "DECREMENT_QUANTITY":
            return state
            .map((item) =>
                item.id === action.payload ? { ...item, quantity: item.quantity -1 } : item
            )
            .filter((item) => item.quantity > 0);

        case "REMOVE_ITEM":
            return state.filter((item) => item.id !== action.payload);

        default:
            return state;
    }
}