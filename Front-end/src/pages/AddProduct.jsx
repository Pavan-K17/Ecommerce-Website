import { useState } from "react";
import { addProduct } from "../api/productApi";

const AddProduct = () => {
  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    imageUrl: "",
  });

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();
    await addProduct(product);
    alert("Product added");
  };

  return (
    <form onSubmit={submit}>
      <input name="name" placeholder="Name" onChange={handleChange} />
      <input name="description" placeholder="Description" onChange={handleChange} />
      <input name="price" placeholder="Price" onChange={handleChange} />
      <input name="imageUrl" placeholder="Image URL" onChange={handleChange} />
      <button>Add Product</button>
    </form>
  );
};

export default AddProduct;
