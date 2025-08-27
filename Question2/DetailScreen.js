import React, { useEffect, useState } from "react";
import { View, Text, Image, ActivityIndicator } from "react-native";

export default function DetailScreen({ route }) {
  const { id } = route.params;
  const [product, setProduct] = useState(null);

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

  if (!product) return <ActivityIndicator size="large" color="blue" style={{ flex:1, justifyContent:"center" }} />;

  return (
    <View
      style={{
        flex: 1,
        padding: 20,
        alignItems: "center",
      }}
    >
      <Image
        source={{ uri: product.image }}
        style={{
          width: 250,
          height: 250,
          resizeMode: "contain",
          marginBottom: 20,
        }}
      />
      <Text style={{ fontSize: 24, fontWeight: "bold", marginBottom: 10, textAlign:"center" }}>
        {product.title}
      </Text>
      <Text style={{ fontSize: 20, color: "green", marginBottom: 15 }}>
        💲{product.price}
      </Text>
      <Text style={{ fontSize: 15, textAlign: "center" }}>
        {product.description}
      </Text>
    </View>
  );
}
