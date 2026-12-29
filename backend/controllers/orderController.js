const mongoose = require("mongoose");
const Product = require("../models/Product");

// Place an order: decrease the stock of every item, or of none
const checkout = async (req, res) => {
  const { items } = req.body || {};
  const valid =
    Array.isArray(items) &&
    items.length > 0 &&
    items.every(
      (i) => mongoose.isValidObjectId(i?.id) && Number.isInteger(i.qty) && i.qty > 0,
    );

  if (!valid) {
    return res.status(400).json({ message: "Invalid cart" });
  }

  let session;
  try {
    session = await mongoose.startSession();

    await session.withTransaction(async () => {
      for (const { id, qty } of items) {
        const updated = await Product.findOneAndUpdate(
          { _id: id, stock: { $gte: qty } },
          { $inc: { stock: -qty } },
          { session },
        );

        if (!updated) {
          const product = await Product.findById(id).session(session);
          const error = new Error(
            product
              ? `Only ${product.stock} left of ${product.name}`
              : "A product in your cart no longer exists",
          );
          error.status = 409;
          throw error;
        }
      }
    });

    res.status(200).json({ message: "Order placed" });
  } catch (error) {
    res.status(error.status || 500).json({ message: error.message });
  } finally {
    await session?.endSession();
  }
};

module.exports = { checkout };
