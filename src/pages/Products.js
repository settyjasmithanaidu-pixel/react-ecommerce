
import ProductCard from "../components/ProductCard";
import products from "../data/products";

function Products({ addToCart }) {

  return (
    <div className="products-page">

      <h2 className="page-title">
        Our Products
      </h2>

      <p className="page-description">
        Explore our latest collection of products.
      </p>

      <div className="products-container">

        {products.map((product) => (

          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
          />

        ))}

      </div>

    </div>
  );
}

export default Products;
