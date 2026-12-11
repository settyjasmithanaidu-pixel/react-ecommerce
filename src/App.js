
import { useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";

import "./App.css";

function App() {

  const [cartItems, setCartItems] = useState([]);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const grandTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  function addToCart(product, quantity = 1) {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + quantity
              }
            : item
        );
      }

      return [...prevItems, { ...product, quantity }];
    });
  }

  return (
    <BrowserRouter>

      <Navbar cartCount={cartCount} />

      <Routes>

        {/* Home Page */}

        <Route
          path="/"
          element={<Products addToCart={addToCart} />}
        />

        {/* Products Page */}

        <Route
          path="/products"
          element={<Products addToCart={addToCart} />}
        />

        {/* Product Details */}

        <Route
          path="/products/:id"
          element={<ProductDetails addToCart={addToCart} />}
        />

        {/* Login Page */}

        <Route
          path="/login"
          element={<Login />}
        />

        {/* Register Page */}

        <Route
          path="/register"
          element={<Register />}
        />

        {/* Cart Page */}

        <Route
          path="/cart"
          element={
            <div className="cart-page">

              <h2>My Shopping Cart</h2>

              {cartItems.length === 0 ? (
                <h3>Your Cart Is Empty</h3>
              ) : (
                <>

                  {cartItems.map((item) => (
                    <div className="cart-item" key={item.id}>

                      <img
                        src={item.image}
                        alt={item.name}
                      />

                      <div className="cart-item-details">

                        <h3>{item.name}</h3>

                        <p>
                          Price: ₹
                          {item.price.toLocaleString("en-IN")}
                        </p>

                        <p>
                          Quantity: {item.quantity}
                        </p>

                        <p>
                          Subtotal: ₹
                          {(item.price * item.quantity).toLocaleString("en-IN")}
                        </p>

                      </div>

                    </div>
                  ))}

                  <div className="cart-summary">

                    <h2>Cart Summary</h2>

                    <p>
                      Total Items: {cartCount}
                    </p>

                    <h3>
                      Grand Total: ₹
                      {grandTotal.toLocaleString("en-IN")}
                    </h3>

                  </div>

                </>
              )}

            </div>
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
