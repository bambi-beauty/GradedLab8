import React, { useState, useeffect} from "react";
import { useParams, Link } from "react-router-dom";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

   const ProductDetail = () => {
   const { id } = useParams();
   const [product, setProduct] = useState(null);
   const [loading, setLoading] = useState(true);

   useEffect(() => {
     const fetchProduct = async () => {
       try {
         const response = await fetch(`https://fakestoreapi.com/products/${id}`);
         const data = await response.json();
         setProduct(data);
        setLoading(false);
       } catch (error) {
         console.error('Error fetching product:', error);
         setLoading(false);
       }
    };
     fetchProduct();
   }, [id]);
} 

  if (!product) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <Link to="/">⬅ Back to Products</Link>
      <h2>{product.title}</h2>
      <img src={product.image} alt={product.title} style={{ width: "200px", height: "200px", objectFit: "contain" }} />
      <p><b>Price:</b> ${product.price}</p>
      <p>{product.description}</p>
      <p><b>Category:</b> {product.category}</p>
    </div>
  );
}


