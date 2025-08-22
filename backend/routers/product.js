const express = require("express");
const productController = require("../controllers/product");

const router = express.Router()

// API End Points/Routes
router
  .get("/", productController.getAllProducts)
  .get("/:id", productController.getProduct)
  .post("/", productController.createProduct)
  .put("/:id", productController.replaceProduct)
  .patch("/:id", productController.updateProduct)
  .delete("/:id", productController.deleteProduct);

  exports.router = router