//import express from 'express'
const express = require("express");
const productRouter = require('./routers/product')
const seedRouter = require('./routers/seed')
const cartRouter = require('./routers/cart')
const connectDB = require('./db/connect');
const cors = require('cors')
//const data = require('./data')

console.log("Hello Express");

//console.log(data.data.products)

const server = express();
server.use(express.urlencoded({ extended: false }));
server.use(express.json());
server.use(cors())
server.use('/products',productRouter.router)
server.use('/cart', cartRouter.router)
server.use('/seed', seedRouter.router);

const PORT = 5000;


server.listen(PORT, () => {
  console.log("Express Server Started", PORT);
});



const start = async () => {
  try {
    await connectDB('Your MongoDB Connect Nodejs Driver link here with database name');
    // server.listen(PORT, () =>
    //   console.log(`Server is listening on port ${PORT}...`)
    // );
    console.log('database connected')
  } catch (error) {
    console.log(error);
  }
};

start();
