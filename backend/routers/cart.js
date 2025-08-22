const express = require("express");
const cartController = require("../controllers/cart");

const router = express.Router()

// API End Points/Routes
router
  .get("/", cartController.getAllCarts)
  .get("/:id", cartController.getCart)
  .post("/", cartController.createCart)
  .patch("/:id", cartController.updateCart)
  .delete("/:id", cartController.deleteCart)
  

  exports.router = router