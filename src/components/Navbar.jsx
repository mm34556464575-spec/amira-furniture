function Navbar({ setPage, isAdmin, setIsAdmin, currentPage }) {
  return (
    <header className="navbar">
      <h1 className="logo">👑 الأميرة للموبيليا</h1>

      <nav className="nav-buttons">
        <button
          className={currentPage === "home" ? "active-btn" : ""}
          onClick={() => setPage("home")}
        >
          الرئيسية
        </button>

        <button
          className={currentPage === "bedrooms" ? "active-btn" : ""}
          onClick={() => setPage("bedrooms")}
        >
          غرف نوم
        </button>

        <button
          className={currentPage === "kids" ? "active-btn" : ""}
          onClick={() => setPage("kids")}
        >
          غرف أطفال
        </button>

        <button
          className={currentPage === "wardrobes" ? "active-btn" : ""}
          onClick={() => setPage("wardrobes")}
        >
          دواليب
        </button>

        {!isAdmin ? (
          <button
            className={currentPage === "login" ? "active-btn" : ""}
            onClick={() => setPage("login")}
          >
            لوحة التحكم
          </button>
        ) : (
          <button className="logout" onClick={() => setIsAdmin(false)}>
            تسجيل خروج
          </button>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
