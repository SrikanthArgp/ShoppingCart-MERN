const express = require("express");
const model = require("../models/product");
const data = require('../data')

const Product = model.Product;

const router = express.Router();

router.get('/', async (req, res) => {
  console.log(data.data.products)
  await Product.deleteMany({});
 const createdProducts = await Product.insertMany(data.data.products);
 
   res.send( createdProducts);
});

exports.router = router
