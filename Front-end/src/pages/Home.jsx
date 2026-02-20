import { useEffect, useState, useContext } from "react";
import api from "../api/axiosConfig";
import { CartContext } from "../context/CartContext";
import "../styles/ProductGrid.css";

const Home = () => {
  const [products, setProducts] = useState([]);

 
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    api.get("/products")
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="page-container">
      <h2 className="page-title">Products</h2>

      <div className="product-grid">
        {products.map(product => (
          <div className="product-card" key={product.id}>
            <img
              src={product.imageUrl}
              alt={product.name}
              className="product-image"
            />

            <div className="product-info">
              <h3>{product.name}</h3>
              <p className="desc">{product.description}</p>
              <p className="price">₹{product.price}</p>

              <button
                className="btn"
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
