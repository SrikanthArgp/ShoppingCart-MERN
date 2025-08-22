const mongoose = require('mongoose');
const { Schema } = mongoose;

const cartSchema = new Schema({
    title: {type: String, required: true, unique: true} ,
    price: {type: Number, min:[0,'wrong price'],required: true},
    description: String,
    category: {type: String},
    image:  String ,
    rating: {type: Number, min:[0,'wrong min rating'], max:[5,'wrong max rating'], default:0},
    stock : {type :Number, min:[0, 'wrong stock']},
    quantity : {type: Number, min:[0,'wrong min rating'] },
    comment:{type:String}
  });
  
exports.Cart = mongoose.model('Cart', cartSchema);