import { createStore } from "redux";

const initialState = {
    cart: [] // renamed count -> cart for clarity
};

function reducer(state = initialState, action) {
    switch (action.type) {
        case "ADD_TO_CART":
            return { ...state, cart: [...state.cart, action.product] };
        case "RESET":
            return { ...state, cart: [] };
        default:
            return state;
    }
}

const store = createStore(reducer);

export default store;
