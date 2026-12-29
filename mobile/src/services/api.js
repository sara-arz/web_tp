import { API_URL } from "../config";

let token = null;
export const setToken = (t) => {
  token = t;
};

async function request(path, { method = "GET", body, auth = false } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);

  const headers = { "Content-Type": "application/json" };
  if (auth && token) headers.Authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });
  } catch (e) {
    throw new Error(
      "Cannot reach the server. Check that the backend is running and the phone is on the same Wi-Fi.",
    );
  } finally {
    clearTimeout(timer);
  }

  let data = null;
  try {
    data = await response.json();
  } catch (e) {}

  if (!response.ok) {
    const err = new Error(
      data?.message || `Request failed (${response.status})`,
    );
    err.status = response.status;
    throw err;
  }
  return data;
}

const normalize = (p) => ({
  ...p,
  id: p._id,
  image: p.imageUrl,
  specs: p.specs || {},
});

export const getProducts = async () =>
  (await request("/products")).map(normalize);
export const getProduct = async (id) =>
  normalize(await request(`/products/${id}`));

export const registerUser = (d) =>
  request("/auth/register", { method: "POST", body: d });
export const loginUser = (d) =>
  request("/auth/login", { method: "POST", body: d });

export const getUserData = () => request("/user/me", { auth: true });
export const saveCart = (cart) =>
  request("/user/cart", { method: "PUT", body: { cart }, auth: true });

export const checkoutCart = (items) =>
  request("/orders/checkout", { method: "POST", body: { items }, auth: true });

export const saveWishlist = (wishlist) =>
  request("/user/wishlist", { method: "PUT", body: { wishlist }, auth: true });
