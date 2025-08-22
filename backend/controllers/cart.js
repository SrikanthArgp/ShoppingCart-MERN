
const model = require('../models/cart')
const mongoose = require('mongoose');
const Cart = model.Cart;

// Create
exports.createCart = async (req, res) => {
  // const cart = new Cart(req.body);
  // const cart_item=await cart.save()
  // res.json(cart_item)

  const cart_item = await Cart.create(req.body)
  res.json(cart_item)
};

exports.getAllCarts = async (req, res) => {
  const cart_items = await Cart.find();
  res.json(cart_items);
};

exports.getCart = async (req, res) => {
  const id = req.params.id;
  console.log({id})
  const cart_item = await Cart.findById(id);
  res.json(cart_item);
};

exports.updateCart = async (req, res) => {
  const id = req.params.id;
  console.log(req.body)
  try{
  const doc = await Cart.findOneAndUpdate({_id:id},req.body, {new:true})
  res.status(201).json(doc);
  }
  catch(err){
    console.log(err);
    res.status(400).json(err);
  }
};
exports.deleteCart = async (req, res) => {
  const id = req.params.id;
//  console.log(req.body.title)
  try{
  const doc = await Cart.findOneAndDelete({_id:id})
  res.status(201).json(doc);
  }
  catch(err){
    console.log(err);
    res.status(400).json(err);
  }
};

// exports.deleteTitle = async (req, res) => {
//   //const reqTitle = req.params.title;
//   console.log(req.body.title)
//  // try{
// //  const doc = await Cart.findOneAndDelete({title:reqTitle})
//   res.status(201).json(req.body.title);
//   // }
//   // catch(err){
//   //   console.log(err);
//   //   res.status(400).json(err);
//   // }
// };