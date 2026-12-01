
import { describe, test, expect } from "vitest";
import { cartReducer } from "./cartReducer";

const item = {
  cartItemId: "item-1",
  productId: "vanilla-cupcakes",
  name: "Vanilla cupcakes",
  basePrice: 6000,
  selectedOptions: [
    {
      id: "box",
      choiceId: "box-6",
      choiceLabel: "Box of 6",
      extra: 0,
    },
  ],
  quantity: 1,
  unitPrice: 6000,
};

const differentOptionsItem = {
  ...item,
  cartItemId: "item-2",
  selectedOptions: [
    {
      id: "box",
      choiceId: "box-12",
      choiceLabel: "Box of 12",
      extra: 6000,
    },
  ],
  quantity: 1,
  unitPrice: 12000,
};

describe("cartReducer", () => {
  test("adds a new item to the cart", () => {
    const state = [];

    const result = cartReducer(state, {
      type: "ADD_ITEM",
      payload: item,
    });

    expect(result).toEqual([item]);
  });

  test("increases quantity when the same product with the same options is added", () => {
    const state = [item];

    const result = cartReducer(state, {
      type: "ADD_ITEM",
      payload: { ...item, quantity: 2 },
    });

    expect(result).toHaveLength(1);
    expect(result[0].quantity).toBe(3);
  });

  test("adds the same product with different options as a separate item", () => {
    const state = [item];

    const result = cartReducer(state, {
      type: "ADD_ITEM",
      payload: differentOptionsItem,
    });

    expect(result).toHaveLength(2);
    expect(result[0]).toEqual(item);
    expect(result[1]).toEqual(differentOptionsItem);
  });

  test("combines items with equivalent options in a different order", () => {
    const itemWithMultipleOptions = {
      ...item,
      selectedOptions: [
        {
          id: "size",
          choiceId: "8-inch",
          choiceLabel: "8-inch",
          extra: 8000,
        },
        {
          id: "flavour",
          choiceId: "strawberry",
          choiceLabel: "Strawberry",
          extra: 1500,
        },
      ],
    };

    const itemWithReorderedOptions = {
      ...itemWithMultipleOptions,
      cartItemId: "item-2",
      selectedOptions: [
        {
          id: "flavour",
          choiceId: "strawberry",
          choiceLabel: "Strawberry",
          extra: 1500,
        },
        {
          id: "size",
          choiceId: "8-inch",
          choiceLabel: "8-inch",
          extra: 8000,
        },
      ],
      quantity: 2,
    };

    const result = cartReducer([itemWithMultipleOptions], {
      type: "ADD_ITEM",
      payload: itemWithReorderedOptions,
    });

    expect(result).toHaveLength(1);
    expect(result[0].quantity).toBe(3);
  });

  test("removes an item from the cart", () => {
    const state = [item, differentOptionsItem];

    const result = cartReducer(state, {
      type: "REMOVE_ITEM",
      payload: { cartItemId: "item-1" },
    });

    expect(result).toEqual([differentOptionsItem]);
  });

  test("updates the quantity of an item", () => {
    const state = [item];

    const result = cartReducer(state, {
      type: "UPDATE_QUANTITY",
      payload: {
        cartItemId: "item-1",
        quantity: 5,
      },
    });

    expect(result[0].quantity).toBe(5);
  });

  test("clears the cart", () => {
    const state = [item, differentOptionsItem];

    const result = cartReducer(state, {
      type: "CLEAR_CART",
    });

    expect(result).toEqual([]);
  });

  test("returns the existing state for an unknown action", () => {
    const state = [item];

    const result = cartReducer(state, {
      type: "UNKNOWN_ACTION",
    });

    expect(result).toBe(state);
  });

  test("does not mutate the original state when adding an item", () => {
    const state = [item];
    const originalState = structuredClone(state);

    cartReducer(state, {
      type: "ADD_ITEM",
      payload: differentOptionsItem,
    });

    expect(state).toEqual(originalState);
  });

  test("does not mutate the original state when updating quantity", () => {
    const state = [item];
    const originalState = structuredClone(state);

    cartReducer(state, {
      type: "UPDATE_QUANTITY",
      payload: {
        cartItemId: "item-1",
        quantity: 4,
      },
    });

    expect(state).toEqual(originalState);
  });
});
