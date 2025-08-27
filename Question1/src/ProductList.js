import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";

export default  function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
  const fetchProduct = async () => {
    try {
      const response = await fetch(`https://fakestoreapi.com/products/${id}`);
      const data = await response.json();
      setProduct(data);   
    } catch (error) {
      console.error("Error Fetching Product: ", error);
    }
  };
  fetchProduct(); 
}, [id]); 

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "22px" }}>
      {products.map((product) => (
        <Link to={`/product/${product.id}`} key={product.id} style={{ textDecoration: "none" }}>
          <ProductCard product={product} />
        </Link>
      ))}
    </div>
  );
}


