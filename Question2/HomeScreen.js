import React, { useEffect, useState } from "react";
import { View, Text, FlatList, Image, TouchableOpacity, ActivityIndicator, StyleSheet } from "react-native";

export default function HomeScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("https://fakestoreapi.com/products");
        const data = await response.json();
        setProducts(data);
        setLoading(false);
      } catch (error) {
        console.error("Error Fetching Products: ", error);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) {
    return (
      <ActivityIndicator 
        size="large" 
        color="blue" 
        style={{ flex:1, justifyContent:"center", alignItems:"center" }} 
      />
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={item => "" + item.id}
        renderItem={({ item }) => (
          <TouchableOpacity 
            onPress={() => navigation.navigate("Detail", { id: item.id })}
            style={styles.productItem}
          >
            <Image 
              source={{ uri: item.image }} 
              style={styles.productImage} 
            />
            <Text style={styles.productTitle}>
              {item.title}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  productItem: {
    flexDirection: "row",
    padding: 20,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#806363ff",
    borderRadius: 15,
    alignItems: "center",
  },
  productImage: {
    width: 50,
    height: 50,
    marginRight: 10,
  },
  productTitle: {
    flex: 1,
    fontSize: 15,
  },
});
