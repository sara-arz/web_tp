import {
  ADD_TO_CART,
  REMOVE_FROM_CART,
  INCREMENT,
  DECREMENT,
  CLEAR_CART,
  TOGGLE_WISHLIST,
  SET_USER_DATA,
  RESET_USER_DATA,
} from "./actions";

const initialState = {
  items: [],
  wishlist: [],
};

export default function reducer(state = initialState, action) {
  switch (action.type) {
    case SET_USER_DATA:
      return {
        items: action.payload.cart || [],
        wishlist: action.payload.wishlist || [],
      };

    case RESET_USER_DATA:
      return initialState;

    case ADD_TO_CART: {
      const { product, qty, color } = action.payload;
      const key = `${product.id}-${color}`;
      const exists = state.items.some((i) => i.key === key);

      return {
        ...state,
        items: exists
          ? state.items.map((i) =>
              i.key === key ? { ...i, qty: i.qty + qty } : i,
            )
          : [...state.items, { ...product, key, color, qty }],
      };
    }

    case INCREMENT:
      return {
        ...state,
        items: state.items.map((i) =>
          i.key === action.payload ? { ...i, qty: i.qty + 1 } : i,
        ),
      };

    case DECREMENT:
      return {
        ...state,
        items: state.items
          .map((i) => (i.key === action.payload ? { ...i, qty: i.qty - 1 } : i))
          .filter((i) => i.qty > 0),
      };

    case REMOVE_FROM_CART:
      return {
        ...state,
        items: state.items.filter((i) => i.key !== action.payload),
      };

    case CLEAR_CART:
      return { ...state, items: [] };

    case TOGGLE_WISHLIST:
      return {
        ...state,
        wishlist: state.wishlist.includes(action.payload)
          ? state.wishlist.filter((id) => id !== action.payload)
          : [...state.wishlist, action.payload],
      };

    default:
      return state;
  }
}

export const selectItems = (s) => s.items;
export const selectWishlist = (s) => s.wishlist;
export const selectCount = (s) => s.items.reduce((n, i) => n + i.qty, 0);
export const selectSubtotal = (s) =>
  s.items.reduce((n, i) => n + i.qty * i.price, 0);
