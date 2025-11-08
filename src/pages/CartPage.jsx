import React from "react";
import { useSelector } from "react-redux";
import CartItem from "../components/CartItem";
import { useNavigate } from "react-router-dom";

const CartPage = () => {
  const cart = useSelector(state => state.cart);
  const navigate = useNavigate();

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>
      <p>Total Items: {cart.totalCount}</p>
      <p>Total Price: ${cart.totalPrice}</p>
      {cart.items.map(item => <CartItem key={item.id} item={item} />)}
      <button className="checkout-btn" onClick={() => alert("Coming Soon")}>Checkout</button>
      <button className="continue-btn" onClick={() => navigate("/products")}>Continue Shopping</button>
    </div>
  );
};

export default CartPage;
