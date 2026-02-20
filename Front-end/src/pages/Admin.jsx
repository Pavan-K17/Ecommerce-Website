import { useState } from "react";
import api from "../api/axiosConfig";

const Admin = () => {
  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    imageUrl: ""
  });

  const submit = async () => {
    await api.post("/products", product);
    alert("Product added!");
  };

  return (
    <div className="container">
      <h2>Admin Panel</h2>

      <input placeholder="Name" onChange={e => setProduct({...product, name: e.target.value})} />
      <input placeholder="Description" onChange={e => setProduct({...product, description: e.target.value})} />
      <input placeholder="Price" onChange={e => setProduct({...product, price: e.target.value})} />
      <input placeholder="Image URL" onChange={e => setProduct({...product, imageUrl: e.target.value})} />

      <button className="btn" onClick={submit}>Add Product</button>
    </div>
  );
};

export default Admin;
