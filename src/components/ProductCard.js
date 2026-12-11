
import { useState } from "react";
import { Link } from "react-router-dom";

function ProductCard({ product, addToCart }) {

  const [showQuantity, setShowQuantity] = useState(false);
  const [quantity, setQuantity] = useState(1);

  function handleAddToCart() {
    addToCart(product, quantity);
    setQuantity(1);
    setShowQuantity(false);
  }

  return (
    <div className="product-card">

      <div className="product-image">
        <img
          src={product.image}
          alt={product.name}
        />
      </div>

      <div className="product-info">

        <span className="product-category">
          {product.category}
        </span>

        <h3>{product.name}</h3>

        <h4 className="product-price">
          ₹{product.price.toLocaleString("en-IN")}
        </h4>

        <div className="product-buttons">

          <Link
            to={`/products/${product.id}`}
            className="details-btn"
          >
            View Details
          </Link>

          {!showQuantity && (
            <button
              className="add-cart-btn"
              onClick={() => setShowQuantity(true)}
            >
              Add to Cart
            </button>
          )}

        </div>

        {showQuantity && (
          <div className="card-quantity">

            <h4>Select Quantity</h4>

            <div className="quantity-selector">

              <button
                onClick={() =>
                  setQuantity(prev => Math.max(1, prev - 1))
                }
              >
                -
              </button>

              <span>{quantity}</span>

              <button
                onClick={() =>
                  setQuantity(prev => prev + 1)
                }
              >
                +
              </button>

            </div>

            <button
              className="add-cart-btn"
              onClick={handleAddToCart}
            >
              Confirm Add to Cart
            </button>

          </div>
        )}

      </div>

    </div>
  );
}

export default ProductCard;
