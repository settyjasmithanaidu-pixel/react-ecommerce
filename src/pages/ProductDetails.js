
import { useParams, Link } from "react-router-dom";

import products from "../data/products";

function ProductDetails() {

  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <div className="product-details">
        <h2>Product Not Found</h2>

        <p>
          The product you are looking for does not exist.
        </p>

        <Link to="/products">
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="product-details">

      <div className="details-landscape">

        <div className="details-image">
          <img
            src={product.image}
            alt={product.name}
          />
        </div>

        <div className="details-info">

          <span className="product-category">
            {product.category}
          </span>

          <h2>{product.name}</h2>

          <h3 className="product-price">
            Price: ₹{product.price.toLocaleString("en-IN")}
          </h3>

          <p>
            <strong>Company:</strong>{" "}
            {product.company || product.brand || "Not Available"}
          </p>

          <p>
            <strong>Color:</strong>{" "}
            {product.color || "Not Available"}
          </p>

          <h3>Description</h3>

          <p>
            {product.description ||
              `Explore the ${product.name}. A great choice in ${product.category}.`}
          </p>

          <Link
            to="/products"
            className="details-btn back-btn"
          >
            Back to Products
          </Link>

        </div>

      </div>

    </div>
  );
}

export default ProductDetails;
