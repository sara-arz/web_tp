const API_URL = "http://localhost:3000/api";

export async function getProducts() {
  const response = await fetch(`${API_URL}/products`);

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  const data = await response.json();

  return data.map((product) => ({
    ...product,
    id: product._id,
    image: product.imageUrl,
    currency: "DZD",
    specs: product.specs || {},
  }));
}

export async function registerUser(userData) {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Registration failed");
  }

  return data;
}

export async function loginUser(credentials) {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Login failed");
  }

  return data;
}

const getAuthHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem("technest-token")}`,
});

// Get logged-in user's cart and wishlist
export async function getUserData() {
  const response = await fetch(`${API_URL}/user/me`, {
    headers: getAuthHeaders(),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch user data");
  }

  return data;
}

// Save cart
export async function saveCart(cart) {
  const response = await fetch(`${API_URL}/user/cart`, {
    method: "PUT",
    headers: getAuthHeaders(),
    body: JSON.stringify({ cart }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to save cart");
  }

  return data;
}

// Save wishlist
export async function saveWishlist(wishlist) {
  const response = await fetch(`${API_URL}/user/wishlist`, {
    method: "PUT",
    headers: getAuthHeaders(),
    body: JSON.stringify({ wishlist }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to save wishlist");
  }

  return data;
}
