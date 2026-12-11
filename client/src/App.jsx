
import "./App.css";
import { useEffect, useState } from "react";
import { useCart } from "./context/CartContext";
import axios from "axios";
import CartSection from "./components/CartSection";
import CartDrawer from "./components/CartDrawer";
import Checkout from "./components/Checkout";
import OrderConfirmation from "./components/OrderConfirmation";
import AuthModal from "./components/AuthModal";
import { Routes, Route, useNavigate, useParams, Outlet } from "react-router-dom";



function Navbar({ onCartClick, onLoginClick, user, onLogout }) {
  const { cartCount } = useCart();

  return (
    <nav className="navbar">
      <a href="#" className="logo">
        BURGER<span>DISTRICT.</span>
      </a>

      <div className="nav-links">
        <a href="#">Home</a>
        <a href="#menu">Our Menu</a>
        <a href="#about">About Us</a>
      </div>

      <div className="navbar-actions">
        {user ? (
          <>
            <span className="navbar-user">
              Hi, {user.name}
            </span>

            <button className="navbar-logout" onClick={onLogout}>
              Logout
            </button>
          </>
        ) : (
          <button className="navbar-login" onClick={onLoginClick}>
            Login / Signup
          </button>
        )}

        <button className="nav-button" onClick={onCartClick}>
          Cart ({cartCount}) 🛒
        </button>
      </div>
    </nav>
  );
}



function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="eyebrow">FRESHLY MADE. NEVER ORDINARY.</p>

        <h1>
          BIG BITES.<br />
          <span>BIGGER</span> CRAVINGS.
        </h1>

        <p className="hero-description">
          Fresh ingredients, bold flavours and burgers made
          to satisfy every craving. Welcome to Burger District.
        </p>

        <div className="hero-actions">
          <a href="#menu" className="primary-button">
            Explore Menu →
          </a>
          <a href="#about" className="secondary-button">
            Discover Our Story
          </a>
        </div>

        <div className="hero-stats">
          <div>
            <strong>100%</strong>
            <span>Fresh Ingredients</span>
          </div>
          <div>
            <strong>BIG</strong>
            <span>On Flavour</span>
          </div>
          <div>
            <strong>MADE</strong>
            <span>Fresh To Order</span>
          </div>
        </div>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1200"
          alt="Delicious double cheeseburger"
        />
        <div className="image-label">
          <span>THE GOOD STUFF</span>
          <strong>NO SHORTCUTS.</strong>
        </div>
      </div>
    </section>
  );
}



function FeaturedMenu() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { category } = useParams();
  const navigate = useNavigate();

  const categories = ["All", "Burgers", "Fries", "Drinks", "Shakes"];

  const activeCategory =
    categories.find(
      (item) => item.toLowerCase() === category?.toLowerCase()
    ) || "All";
    const { addToCart } = useCart();

useEffect(() => {
  axios
    .get("http://localhost:5000/api/menu?restaurant=burger")
    .then((response) => {
      setItems(response.data.data);
    })
    .catch((error) => {
      setError(error.message);
    })
    .finally(() => {
      setLoading(false);
    });
}, []);


  const filteredItems =
    activeCategory === "All"
      ? items
      : items.filter(
          (item) => item.category.toLowerCase() === activeCategory.toLowerCase()
        );

  return (
    <section className="featured-section" id="menu">
      <div className="section-heading">
        <div>
          <p className="eyebrow">MADE FOR YOUR CRAVINGS</p>
          <h2>EXPLORE OUR <span>MENU.</span></h2>
        </div>
      </div>

      <div className="category-filters">
        {categories.map((category) => (
          <button
            key={category}
            className={
              activeCategory === category ? "filter-btn active" : "filter-btn"
            }
            onClick={() =>
              navigate(
                category === "All"
                  ? "/"
                  : `/menu/${category.toLowerCase()}`
              )
            }
          >
            {category}
          </button>
        ))}
      </div>

      {loading && <p>Loading Burger District menu...</p>}

      {error && <p className="error-message">{error}</p>}

      {!loading && !error && (
        <div className="menu-grid">
          {filteredItems.map((item) => (
            <article className="menu-card" key={item._id}>
              <img
                src={
                  item.image.startsWith("http")
                    ? item.image
                    : `/assets/${item.image.replace("../assets/", "")}`
                }
                alt={item.name}
              />

              <div className="menu-card-content">
                <h3>{item.name}</h3>
                <p>{item.description}</p>

                <div className="menu-card-bottom">
                  <strong>₹{item.price}</strong>
                  <button
                    className="add-cart-btn"
                    onClick={()=> addToCart(item)}
                  >+ Add</button>
                </div>
              </div>
            </article>
          ))}

          {filteredItems.length === 0 && (
            <p>No items found in this category.</p>
          )}
        </div>
      )}
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer" id="about">
      <a href="#" className="logo">
        BURGER<span>DISTRICT.</span>
      </a>
      <p>Good burgers. Great moments. No compromises.</p>
      <span>© 2026 Burger District. All rights reserved.</span>
    </footer>
  );
}

function HomeLayout({
  onCartClick,
  onLoginClick,
  user,
  onLogout
}) {
  return (
    <>
      <Navbar
        onCartClick={onCartClick}
        onLoginClick={onLoginClick}
        user={user}
        onLogout={onLogout}
      />

      <main>
        <Hero />
        <Outlet />
      </main>

      <Footer />
    </>
  );
}



function App() {
  const navigate = useNavigate();

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);
  const [user, setUser] = useState(null);

  const { cart } = useCart();

  const handleCheckout = () => {
    if (cart.length === 0) return;

    setIsCartOpen(false);
    navigate("/checkout");
    window.scrollTo(0, 0);
  };

  const handleOrderPlaced = (order) => {
    setPlacedOrder(order);
    navigate("/order-success");
    window.scrollTo(0, 0);
  };

  const handleBackHome = () => {
    navigate("/");
    window.scrollTo(0, 0);
  };

  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <Routes>
      {/* HOME LAYOUT WITH NESTED ROUTES */}
      <Route
        element={
          <>
            <HomeLayout
              onCartClick={() => setIsCartOpen(true)}
              onLoginClick={() => setIsAuthOpen(true)}
              user={user}
              onLogout={handleLogout}
            />

            <CartDrawer
              isOpen={isCartOpen}
              onClose={() => setIsCartOpen(false)}
              onCheckout={handleCheckout}
            />

            <AuthModal
              isOpen={isAuthOpen}
              onClose={() => setIsAuthOpen(false)}
              onLogin={handleLogin}
            />
          </>
        }
      >
        {/* ALL MENU ITEMS */}
        <Route index element={<FeaturedMenu />} />

        {/* DYNAMIC CATEGORY ROUTE */}
        <Route
          path="menu/:category"
          element={<FeaturedMenu />}
        />
      </Route>

      {/* CHECKOUT PAGE */}
      <Route
        path="/checkout"
        element={
          <Checkout
            onBack={handleBackHome}
            onOrderPlaced={handleOrderPlaced}
          />
        }
      />

      {/* ORDER CONFIRMATION PAGE */}
      <Route
        path="/order-success"
        element={
          placedOrder ? (
            <OrderConfirmation
              order={placedOrder}
              onBackHome={handleBackHome}
            />
          ) : (
            <div className="confirmation-page">
              <div className="confirmation-card">
                <h2>No order found.</h2>
                <button
                  className="place-order-btn"
                  onClick={handleBackHome}
                >
                  Back to Home
                </button>
              </div>
            </div>
          )
        }
      />

      {/* 404 PAGE */}
      <Route
        path="*"
        element={
          <div className="confirmation-page">
            <div className="confirmation-card">
              <h1>404 - Page Not Found</h1>
              <button
                className="place-order-btn"
                onClick={handleBackHome}
              >
                Back to Home
              </button>
            </div>
          </div>
        }
      />
    </Routes>
  );
}

export default App;
