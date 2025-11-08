import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Header = () => {
  const totalCount = useSelector(state => state.cart.totalCount);

  return (
    <header>
      <Link to="/"><h2>GreenLeaf Plants</h2></Link>
      <nav>
        <Link to="/products">Products</Link>
        <Link to="/cart">Cart ({totalCount})</Link>
      </nav>
    </header>
  );
};

export default Header;
