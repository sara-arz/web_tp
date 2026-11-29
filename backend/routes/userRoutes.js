
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  getUserData,
  updateCart,
  updateWishlist,
} = require("../controllers/userController");

router.get("/me", protect, getUserData);
router.put("/cart", protect, updateCart);
router.put("/wishlist", protect, updateWishlist);

module.exports = router;
