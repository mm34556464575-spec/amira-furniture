import { useState } from "react";

function ProductCard({ item, isAdmin, onDelete }) {
  const [showImage, setShowImage] = useState(false);

  return (
    <>
      <div className="card">
        <img
          src={item.image}
          alt={item.name}
          onClick={() => setShowImage(true)}
          style={{ cursor: "pointer" }}
        />
        <h3>{item.name}</h3>

        <a
          className="whatsapp"
          href={`https://wa.me/201098572414?text=عايز المنتج ${item.name}`}
          target="_blank"
        >
          اطلب عبر واتساب
        </a>

        {isAdmin && (
          <button className="delete" onClick={onDelete}>
            حذف
          </button>
        )}
      </div>

      {showImage && (
        <div className="overlay" onClick={() => setShowImage(false)}>
          <img className="big-image" src={item.image} alt={item.name} />
        </div>
      )}
    </>
  );
}

export default ProductCard;
