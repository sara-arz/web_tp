
const User = require("../models/User");

// Get the current user's cart and wishlist
const getUserData = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("cart wishlist");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      cart: user.cart,
      wishlist: user.wishlist,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update cart
const updateCart = async (req, res) => {
  try {
    if (!Array.isArray(req.body.cart)) {
      return res.status(400).json({ message: "Cart must be an array" });
    }

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { cart: req.body.cart },
      { new: true, runValidators: true },
    ).select("cart");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ cart: user.cart });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update wishlist
const updateWishlist = async (req, res) => {
  try {
    if (!Array.isArray(req.body.wishlist)) {
      return res.status(400).json({ message: "Wishlist must be an array" });
    }

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { wishlist: req.body.wishlist },
      { new: true, runValidators: true },
    ).select("wishlist");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ wishlist: user.wishlist });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getUserData, updateCart, updateWishlist };
