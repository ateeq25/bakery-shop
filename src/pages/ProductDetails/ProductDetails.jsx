import { useState } from "react";
import { useParams } from "react-router-dom";
import { products } from "../../data/products";
import useCart from "../../hooks/useCart";
import { formatPrice } from "../../utils/formatPrice";
import Photo from "../../components/Photo/Photo";
import styles from "./ProductDetails.module.css";

export default function ProductDetails() {
  const { productId } = useParams();
  const { dispatch } = useCart();

  const product = products.find((item) => item.id === productId);

  const [quantity, setQuantity] = useState("1");
  const [selectedOptions, setSelectedOptions] = useState(() =>
    product
      ? (product.options || []).map((group) => ({
          id: group.id,
          choiceId: group.choices[0].id,
          label: group.label,
          choiceLabel: group.choices[0].label,
          extra: group.choices[0].extra,
        }))
      : [],
  );

  const [added, setAdded] = useState(false);

  if (!product) {
    return <h1>Product not found</h1>;
  }

  const totalExtra = selectedOptions.reduce(
    (total, option) => total + option.extra,
    0,
  );

  const unitPrice = product.price + totalExtra;

  function handleOptionChange(group, choice) {
    setSelectedOptions((currentOptions) =>
      currentOptions.map((option) =>
        option.id === group.id
          ? {
              id: group.id,
              choiceId: choice.id,
              label: group.label,
              choiceLabel: choice.label,
              extra: choice.extra,
            }
          : option,
      ),
    );

    setAdded(false);
  }

  function handleAddToCart() {
    const validQuantity = Math.max(1, Number(quantity) || 1);

    dispatch({
      type: "ADD_ITEM",
      payload: {
        cartItemId: crypto.randomUUID(),
        productId: product.id,
        name: product.name,
        price: unitPrice,
        image: product.image,
        emoji: product.emoji,
        selectedOptions,
        quantity: validQuantity,
      },
    });

    setQuantity(String(validQuantity));
    setAdded(true);
  }

  return (
    <section className={styles.productDetails}>
      <div className={`container ${styles.layout}`}>
        <div className={styles.imageContainer}>
          <Photo id={product.image} fallback={product.emoji} />
        </div>

        <div className={styles.info}>
          <div className={styles.productIntro}>
            <h1>{product.name}</h1>
            <p>{product.description}</p>
          </div>

          <p className={styles.price}>{formatPrice(unitPrice)}</p>

          {(product.options || []).map((group) => (
            <fieldset key={group.id} className={styles.optionGroup}>
              <legend>{group.label}</legend>

              <div className={styles.options}>
                {group.choices.map((choice) => {
                  const selected = selectedOptions.find(
                    (option) => option.id === group.id,
                  );

                  return (
                    <label key={choice.id} className={styles.option}>
                      <input
                        type="radio"
                        name={group.id}
                        value={choice.id}
                        checked={selected?.choiceId === choice.id}
                        onChange={() => handleOptionChange(group, choice)}
                      />

                      <span className={styles.optionLabel}>{choice.label}</span>

                      {choice.extra > 0 && (
                        <span className={styles.optionPrice}>
                          +{formatPrice(choice.extra)}
                        </span>
                      )}
                    </label>
                  );
                })}
              </div>
            </fieldset>
          ))}

          <div className={styles.quantityGroup}>
            <label htmlFor="quantity">Quantity</label>
            <input
              id="quantity"
              type="number"
              min="1"
              value={quantity}
              onChange={(event) => {
                setQuantity(event.target.value);
                setAdded(false);
              }}
              onBlur={() => {
                setQuantity(String(Math.max(1, Number(quantity) || 1)));
              }}
            />
          </div>

          <button
            type="button"
            className={styles.addToCart}
            onClick={handleAddToCart}
          >
            Add to cart
          </button>

          {added && (
            <p className={styles.confirmation} role="status">
              Added to cart successfully.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
