const express = require("express");
const router = express.Router();
const Product = require("../models/Product");
const History = require("../models/History");

// const { check, validationResult } = require("express-validator");

// const validateProduct = [
//   check("stock").notEmpty().withMessage("Stock must be a non-negative Integer"),
//   check("name").notEmpty().withMessage("Product name is required"),
// ];

//Get Products List

router.get("/products", async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      sort = "createdAt",
      order = "desc",
      search = "",
    } = req.query;

    //const safeLimit = parseInt(limit);

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const sortCreteria = { [sort]: order === "desc" ? -1 : 1 };
    const searchFilter = search
      ? {
          $or: [
            { name: { $regex: search, $options: "i" } },
            { category: { $regex: search, $options: "i" } },
            { brand: { $regex: search, $options: "i" } },
          ],
        }
      : {};

    const totalItems = await Product.countDocuments(searchFilter);
    const products = await Product.find(searchFilter)
      .sort({ sortCreteria })
      .skip(skip)
      .limit(parseInt(limit));

    res.json({
      products,
      pagination: {
        totalItems,
        currentPage: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(totalItems / parseInt(limit)),
      },
    });
  } catch (e) {
    res.status(500).json({
      error: "Failed to fetch Products:" + e.message,
    });
  }
});

//Update Products List

router.put("/products/:id", async (req, res) => {
  //   const errors = validationResult(req);
  //   if (!errors.isEmpty()) {
  //     return res.status(400).json({ errors: errors.array() });
  //   }

  const { id } = request.params;

  const {
    stock: newStock,
    user_info = "Manual Update",
    ...updateData
  } = req.body;
  try {
    const oldProduct = await Product.findById(id);

    if (!oldProduct) {
      return res.status(404).json({ error: "Product not found" });
    }

    const oldStock = oldProduct.stock;
    if (newStock !== undefined && parseInt(newStock) !== oldStock) {
      await History.create({
        product_id: id,
        old_quantity: oldStock,
        new_quantity: parseInt(newStock),
        user_info,
      });
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      {
        ...updateData,
        stock: newStock,
      },
      {
        new: true,
        runValidators: true,
      }
    );
    res.json(updatedProduct);
  } catch (error) {
    res
      .status(500)
      .json({ error: "failed to update product " + error.message });
  }
});

router.get("/products/:id/history", async (req, res) => {
  try {
    // const productId = req.params.id;

    const history = await History.find({ product_id: req.params.id }).sort({
      change_date: -1,
    });
    res.json(history);
  } catch (err) {
    res
      .status(500)
      .json({ error: "failed to fetch inventory history: " + error.message });
  }
});

// POST Create New Product API
router.post("/products", async (req, res) => {
  try {
    // Use the Product model to create and save the new product
    const newProduct = new Product(req.body);
    const product = await newProduct.save();

    // Mongoose will automatically handle the stock status update via the pre-save hook.

    res.status(201).json(product);
  } catch (error) {
    // Handle Mongoose unique index error (e.g., duplicate product name)
    if (error.code === 11000) {
      return res
        .status(409)
        .json({ error: "A product with this name already exists." });
    }
    res
      .status(500)
      .json({ error: "Failed to create product: " + error.message });
  }
});

// ... (Your existing router.get("/products", ...) starts here)

module.exports = router;
