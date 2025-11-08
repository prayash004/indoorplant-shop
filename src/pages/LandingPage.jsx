import React from "react";
import { useNavigate } from "react-router-dom";

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      <h1>GreenLeaf Plants</h1>
      <p>Your one-stop shop for houseplants!</p>
      <button onClick={() => navigate("/products")}>Get Started</button>
    </div>
  );
};

export default LandingPage;
