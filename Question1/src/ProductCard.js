import React from "react";

export default function ProductCard({ product }) {
  return (
    <div style={{
      border: "1px solid #000000d7",
      padding: "15px",
      borderRadius: "10px",
      textAlign: "center"
    }}>
      <img src={product.image} alt={product.title} style={{ width: "100px", height: "100px", objectFit: "contain" }} />
      <h3 style={{ fontSize: "18px" }}>{product.title}</h3>
      <p style={{ fontWeight: "bold" }}> R {product.price}</p>
    </div>
  );
}

