const mongoose = require('mongoose');
const { Schema } = mongoose;

const productSchema = new Schema({
    title: {type: String, required: true, unique: true} ,
    price: {type: Number, min:[0,'wrong price'],required: true},
    description: String,
    category: {type: String, required: true},
    image:  String ,
    rating: {type: Number, min:[0,'wrong min rating'], max:[5,'wrong max rating'], default:0},
    stock : {type :Number, min:[0, 'wrong stock']},
    comment:{type:String}
  });
  
exports.Product = mongoose.model('Product', productSchema);