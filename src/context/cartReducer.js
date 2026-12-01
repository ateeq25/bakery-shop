
function areOptionsEqual(optionsA = [], optionsB = []) {
  if (optionsA.length !== optionsB.length) return false;

  const sortedA = [...optionsA].sort((a, b) => a.id.localeCompare(b.id));
  const sortedB = [...optionsB].sort((a, b) => a.id.localeCompare(b.id));

  return sortedA.every(
    (option, index) =>
      option.id === sortedB[index].id &&
      option.choiceId === sortedB[index].choiceId,
  );
}

export function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM": {
      const existingItem = state.find(
        (item) =>
          item.productId === action.payload.productId &&
          areOptionsEqual(item.selectedOptions, action.payload.selectedOptions),
      );

      if (existingItem) {
        return state.map((item) =>
          item.cartItemId === existingItem.cartItemId
            ? { ...item, quantity: item.quantity + action.payload.quantity }
            : item,
        );
      }

      return [...state, action.payload];
    }

    case "REMOVE_ITEM":
      return state.filter(
        (item) => item.cartItemId !== action.payload.cartItemId,
      );

    case "UPDATE_QUANTITY":
      return state.map((item) =>
        item.cartItemId === action.payload.cartItemId
          ? { ...item, quantity: action.payload.quantity }
          : item,
      );

    case "CLEAR_CART":
      return [];

    default:
      return state;
  }
}
