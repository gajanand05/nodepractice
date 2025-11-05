const mongoose = require("mongoose");
mongoose.connect('mongodb://localhost:27017/e-comm')
const ProductSchema = new mongoose.Schema({
  name: String,
  price: Number,
});

module.exports = mongoose.model("products", ProductSchema);