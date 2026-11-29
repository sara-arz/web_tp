import { useEffect, useState } from "react";

import {
  getProducts,
  getUserData,
  saveCart,
  saveWishlist,
} from "./services/api";

import { useDispatch, useSelector } from "react-redux";

import { setUserData, resetUserData } from "./store/actions";

import { selectItems, selectWishlist } from "./store/reducer";

import { categories } from "./data/products";

import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Categories from "./components/Categories.jsx";
import ProductGrid from "./components/ProductGrid.jsx";
import ProductDetail from "./components/ProductDetail.jsx";
import Auth from "./components/Auth.jsx";
import Cart from "./components/Cart.jsx";
import Footer from "./components/Footer";

export default function App() {
  const dispatch = useDispatch();

  // Redux state
  const items = useSelector(selectItems);
  const wishlist = useSelector(selectWishlist);

  // Application state
  const [view, setView] = useState("home");
  const [productId, setProductId] = useState(null);
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [cartOpen, setCartOpen] = useState(false);

  // Products
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Authentication
  const [authOpen, setAuthOpen] = useState(false);

  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("technest-user") || "null"),
  );

  const [userDataLoaded, setUserDataLoaded] = useState(false);

  // Theme
  const [theme, setTheme] = useState(
    () => localStorage.getItem("technest-theme") || "light",
  );

  // Normal login
  const handleLogin = async (data) => {
    localStorage.setItem("technest-token", data.token);

    try {
      const userData = await getUserData();

      dispatch(setUserData(userData));
      setUserDataLoaded(true);

      localStorage.setItem("technest-user", JSON.stringify(data.user));

      setUser(data.user);
      setAuthOpen(false);
    } catch (error) {
      localStorage.removeItem("technest-token");
      dispatch(resetUserData());
      setUserDataLoaded(false);
      throw error;
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("technest-token");
    localStorage.removeItem("technest-user");

    dispatch(resetUserData());
    setUser(null);
    setUserDataLoaded(false);
  };

  // Load products
  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const featured = products.slice(0, 4);

  // Handle Google OAuth redirect
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    const token = params.get("token");
    const userParam = params.get("user");

    if (!token || !userParam) return;

    let cancelled = false;

    const completeGoogleLogin = async () => {
      try {
        const googleUser = JSON.parse(userParam);

        localStorage.setItem("technest-token", token);
        localStorage.setItem("technest-user", JSON.stringify(googleUser));

        setUser(googleUser);

        const data = await getUserData();

        if (cancelled) return;

        dispatch(setUserData(data));
        setUserDataLoaded(true);
        setAuthOpen(false);
      } catch (error) {
        if (cancelled) return;

        console.error("Google login failed:", error);

        localStorage.removeItem("technest-token");
        localStorage.removeItem("technest-user");

        dispatch(resetUserData());
        setUser(null);
        setUserDataLoaded(false);
      } finally {
        window.history.replaceState(
          {},
          document.title,
          window.location.pathname,
        );
      }
    };

    completeGoogleLogin();

    return () => {
      cancelled = true;
    };
  }, [dispatch]);

  // Restore user cart and wishlist on page refresh
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    // Google OAuth handles this request separately
    if (params.has("token")) return;

    const token = localStorage.getItem("technest-token");

    if (!token) {
      setUserDataLoaded(false);
      return;
    }

    let cancelled = false;

    getUserData()
      .then((data) => {
        if (cancelled) return;

        dispatch(setUserData(data));
        setUserDataLoaded(true);
      })
      .catch(() => {
        if (cancelled) return;

        localStorage.removeItem("technest-token");
        localStorage.removeItem("technest-user");

        dispatch(resetUserData());
        setUser(null);
        setUserDataLoaded(false);
      });

    return () => {
      cancelled = true;
    };
  }, [dispatch]);

  // Automatically save cart and wishlist to MongoDB
  useEffect(() => {
    if (!user || !userDataLoaded || !localStorage.getItem("technest-token")) {
      return;
    }

    const timeout = setTimeout(async () => {
      try {
        await Promise.all([saveCart(items), saveWishlist(wishlist)]);
      } catch (error) {
        console.error("Failed to save user data:", error);
      }
    }, 500);

    return () => clearTimeout(timeout);
  }, [items, wishlist, user, userDataLoaded]);

  // Apply theme
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("technest-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  };

  // Navigation
  const top = () => window.scrollTo({ top: 0 });

  const goHome = () => {
    setView("home");
    setQuery("");
    top();
  };

  const goShop = (cat = "All") => {
    const selectedCategory = categories.find((c) => c.id === cat)?.name || cat;

    setCategory(selectedCategory);
    setQuery("");
    setView("shop");
    top();
  };

  const openProduct = (id) => {
    setProductId(id);
    setView("product");
    top();
  };

  const scrollTo = (id) => {
    setView("home");

    setTimeout(
      () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }),
      0,
    );
  };

  const search = (q) => {
    setQuery(q);
    setCategory("All");
    setView("shop");
  };

  // Filter products
  const shown = products.filter(
    (p) =>
      (category === "All" ||
        (category === "Wishlist"
          ? wishlist.includes(p.id)
          : p.category === category)) &&
      `${p.name} ${p.description || ""} ${p.category || ""}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );

  return (
    <>
      <Header
        view={view}
        query={query}
        onSearch={search}
        onHome={goHome}
        onShop={() => goShop()}
        onCategories={() => scrollTo("categories")}
        onAbout={() => scrollTo("about")}
        onWishlist={() => goShop("Wishlist")}
        onCart={() => setCartOpen(true)}
        user={user}
        onLoginClick={() => setAuthOpen(true)}
        onLogout={handleLogout}
      />

      <button
        className="theme-toggle"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
        title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      >
        {theme === "light" ? "🌙" : "☀️"}
      </button>

      <main>
        {loading && <p className="empty">Loading products...</p>}

        {error && <p className="empty">Could not load products: {error}</p>}

        {view === "home" && (
          <>
            <Hero onShop={() => goShop()} />

            <Categories onPick={goShop} onViewAll={() => goShop()} />

            <ProductGrid
              title="Featured Products"
              items={featured}
              onOpen={openProduct}
              onViewAll={() => goShop()}
            />
          </>
        )}

        {view === "shop" && (
          <>
            <div className="chips">
              {["All", ...categories.map((c) => c.name), "Wishlist"].map(
                (c) => (
                  <button
                    key={c}
                    className={c === category ? "chip on" : "chip"}
                    onClick={() => setCategory(c)}
                  >
                    {c}
                  </button>
                ),
              )}
            </div>

            <ProductGrid
              title={category === "All" ? "All Products" : category}
              items={shown}
              onOpen={openProduct}
            />
          </>
        )}

        {view === "product" && (
          <ProductDetail
            key={productId}
            product={products.find((p) => p.id === productId)}
            onHome={goHome}
            onCategory={goShop}
          />
        )}
      </main>

      <Footer
        onHome={goHome}
        onShop={goShop}
        onWishlist={() => goShop("Wishlist")}
        onAbout={() => scrollTo("about")}
      />

      <Cart open={cartOpen} onClose={() => setCartOpen(false)} />

      {authOpen && (
        <Auth onLogin={handleLogin} onClose={() => setAuthOpen(false)} />
      )}
    </>
  );
}
