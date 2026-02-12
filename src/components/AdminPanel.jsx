import { useState } from "react";

function AdminPanel({ addProduct, category }) {
  const [name, setName] = useState("");
  const [image, setImage] = useState(null);

  const handleAdd = () => {
    if (!name || !image) return;
    addProduct(category, name, image);
    setName("");
    setImage(null);
  };

  return (
    <div className="admin-panel">
      <h3>إضافة منتج</h3>
      <input
        type="text"
        placeholder="اسم المنتج"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="file"
        onChange={(e) => setImage(e.target.files[0])}
      />
      <button onClick={handleAdd}>إضافة</button>
    </div>
  );
}

export default AdminPanel;
