const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      require: [true, "Product name is required"],
      unique: true,
      trim: true,
    },
    unit: {
      type: String,
      default: "Pcs",
    },
    category: {
      type: String,
      default: "General",
    },
    brand: {
      type: String,
      default: "N/A",
    },
    stock: {
      type: Number,
      require: [true, "Stock is required"],
      default: 0,
      min: 0,
    },
    status: {
      type: String,
      enum: ["In Stock", "Out of Stock"],
      default: "Out of Stock",
    },
  }, //URL PATH
  { timestamps: true }
);

ProductSchema.pre("save", (next) => {
  //pre-save hook update status based on stock
  this.status = this.stock > 0 ? "IN Stock" : "Out Of Stock";
  next();
});

module.exports = mongoose.model("Product", ProductSchema);
