import { useState } from "react";

export default function App() {
  // Single object in state
  const [product, setProduct] = useState({
    id: 101,
    name: "Wireless Headphones",
    price: 3499,     // in INR
    stock: 12,
    category: "Audio"
  });

  // Local form state for editing two props: price & stock
  const [form, setForm] = useState({
    price: String(3499),
    stock: String(12)
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  // Update exactly two properties immutably
  const updateTwoProps = () => {
    setProduct((prev) => ({
      ...prev,
      price:
        form.price === "" || isNaN(Number(form.price))
          ? prev.price
          : Number(form.price),
      stock:
        form.stock === "" || isNaN(Number(form.stock))
          ? prev.stock
          : Number(form.stock),
    }));
  };

  // Demo button: apply 10% discount & restock by +5 (also two props)
  const discountAndRestock = () => {
    setProduct((prev) => ({
      ...prev,
      price: Math.max(0, Math.round(prev.price * 0.9)),
      stock: prev.stock + 5,
    }));
  };

  const reset = () => {
    const initial = {
      id: 101,
      name: "Wireless Headphones",
      price: 3499,
      stock: 12,
      category: "Audio"
    };
    setProduct(initial);
    setForm({ price: String(initial.price), stock: String(initial.stock) });
  };

  return (
    <div className="card">
      <h1>Create an Object & Update 2 Properties</h1>
      <p className="note">
        We keep a single <b>product</b> object in React state and update its{" "}
        <code>price</code> and <code>stock</code> immutably.
      </p>

      <h3>Current Product</h3>
      <table>
        <tbody>
          <tr><th>ID</th><td>{product.id}</td></tr>
          <tr><th>Name</th><td>{product.name}</td></tr>
          <tr><th>Price</th><td>₹ {product.price}</td></tr>
          <tr><th>Stock</th><td>{product.stock}</td></tr>
          <tr><th>Category</th><td>{product.category}</td></tr>
        </tbody>
      </table>

      <h3 style={{ marginTop: 18 }}>Update two properties</h3>
      <div className="grid">
        <input
          name="price"
          type="number"
          placeholder="New price (INR)"
          value={form.price}
          onChange={handleChange}
        />
        <input
          name="stock"
          type="number"
          placeholder="New stock"
          value={form.stock}
          onChange={handleChange}
        />
      </div>

      <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
        <button className="primary" onClick={updateTwoProps}>
          Update Price & Stock
        </button>
        <button className="ghost" onClick={discountAndRestock}>
          10% Off + Restock +5
        </button>
        <button className="ghost" onClick={reset}>Reset</button>
      </div>

      <h3 style={{ marginTop: 18 }}>Raw State (for reference)</h3>
      <pre>{JSON.stringify(product, null, 2)}</pre>
    </div>
  );
}
