import { useState, useEffect } from "react";
import { defaultData } from "./data";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import AdminPanel from "./components/AdminPanel";
import Slider from "./components/Slider";

function App() {
  const [page, setPage] = useState("home");
  const [isAdmin, setIsAdmin] = useState(false);
  const [data, setData] = useState(defaultData);
  const [search, setSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);

  // تحميل البيانات من localStorage
  useEffect(() => {
    const saved = localStorage.getItem("amiraData");
    if (saved) setData(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("amiraData", JSON.stringify(data));
  }, [data]);

  // إضافة منتج
  const addProduct = (category, name, imageFile) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const newItem = {
        id: Date.now(),
        name,
        price: "5000 جنيه",
        description: "منتج عالي الجودة من معرض الأميرة",
        image: reader.result,
      };

      setData({
        ...data,
        [category]: [...data[category], newItem],
      });
    };
    reader.readAsDataURL(imageFile);
  };

  // حذف منتج
  const deleteProduct = (category, id) => {
    setData({
      ...data,
      [category]: data[category].filter((item) => item.id !== id),
    });
  };

  // عرض المنتجات
  const renderProducts = (category) => (
    <>
      <input
        className="search"
        placeholder="بحث..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="products">
        {data[category]
          .filter((item) =>
            item.name.toLowerCase().includes(search.toLowerCase())
          )
          .map((item) => (
            <ProductCard
              key={item.id}
              item={item}
              isAdmin={isAdmin}
              onDelete={() => deleteProduct(category, item.id)}
              onClick={() => setSelectedProduct(item)}
            />
          ))}

        {isAdmin && (
          <AdminPanel addProduct={addProduct} category={category} />
        )}
      </div>
    </>
  );

  return (
    <div>
      <Navbar setPage={setPage} isAdmin={isAdmin} setIsAdmin={setIsAdmin} />

      <main>
        {/* الصفحة الرئيسية */}
        {page === "home" && (
          <div className="home">
            <h2>مرحباً بكم في معرض الأميرة للموبيليا</h2>
            <p>أفخم غرف النوم – أحدث موديلات الأطفال – أفضل تصميمات الدواليب</p>

            <Slider />

            <div className="home-buttons">
              <button onClick={() => setPage("bedrooms")}>غرف نوم</button>
              <button onClick={() => setPage("kids")}>غرف أطفال</button>
              <button onClick={() => setPage("wardrobes")}>دواليب</button>
            </div>
          </div>
        )}

        {page === "bedrooms" && renderProducts("bedrooms")}
        {page === "kids" && renderProducts("kids")}
        {page === "wardrobes" && renderProducts("wardrobes")}

        {/* صفحة تسجيل دخول الأدمن */}
        {page === "login" && (
          <form
            className="login"
            onSubmit={(e) => {
              e.preventDefault();
              if (e.target.password.value === "1234") {
                setIsAdmin(true);
                setPage("home");
              } else alert("كلمة السر خطأ");
            }}
          >
            <h2>دخول لوحة التحكم</h2>
            <input type="password" name="password" placeholder="كلمة السر" />
            <button type="submit">دخول</button>
          </form>
        )}
      </main>

      {/* صفحة تفاصيل المنتج */}
      {selectedProduct && (
        <div className="product-modal">
          <div className="product-details">
            <button
              className="close-btn"
              onClick={() => setSelectedProduct(null)}
            >
              ✖
            </button>

            <img src={selectedProduct.image} alt="" />
            <h2>{selectedProduct.name}</h2>
            <p>{selectedProduct.description}</p>
            <h3>{selectedProduct.price}</h3>

            <a
              href={`https://wa.me/201098572414?text=عايز المنتج ${selectedProduct.name}`}
              target="_blank"
            >
              <button className="whatsapp">تواصل واتساب</button>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
