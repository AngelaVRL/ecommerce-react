import { useState } from "react";
import { products } from "./data/products";
import ProductCard from "./components/ProductCard";

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <>
      <h1>Tienda</h1>

      <p>Carrito: {cart.length}</p>

      {products.map((p) => (
        <ProductCard key={p.id} product={p} addToCart={addToCart} />
      ))}
    </>
  );
}

export default App;