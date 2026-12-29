import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { getUserData, saveWishlist } from "../services/api";
import { useAuth } from "./AuthContext";

const WishlistContext = createContext(null);
export const useWishlist = () => useContext(WishlistContext);

export function WishlistProvider({ children }) {
  const { token } = useAuth();
  const [ids, setIds] = useState([]);
  const loaded = useRef(false);

  // Load the saved wishlist from the backend after login
  useEffect(() => {
    loaded.current = false;
    if (!token) {
      setIds([]);
      return;
    }
    getUserData()
      .then((d) =>
        setIds((cur) => (d.wishlist?.length ? d.wishlist.map(String) : cur)),
      )
      .catch(() => {})
      .finally(() => {
        loaded.current = true;
      });
  }, [token]);

  // Save to the backend whenever it changes (logged-in users only)
  useEffect(() => {
    if (!token || !loaded.current) return;
    const t = setTimeout(() => saveWishlist(ids).catch(() => {}), 500);
    return () => clearTimeout(t);
  }, [ids, token]);

  const has = (id) => ids.includes(id);
  const toggle = (id) =>
    setIds((cur) =>
      cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id],
    );

  return (
    <WishlistContext.Provider value={{ ids, has, toggle, count: ids.length }}>
      {children}
    </WishlistContext.Provider>
  );
}
