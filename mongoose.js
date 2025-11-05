const fs = require("fs");
const mongoose = require('mongoose')
mongoose.connect('mongodb://localhost:27017/e-comm')
const ProductSchema = new mongoose.Schema({
        name:String,
        price:Number
    }) 

const saveDb = async () => {
    const Product = mongoose.model('products',ProductSchema)
    let data = new Product({name:'m88jjjkkk',price:700})
    let result = await data.save();
    console.log(result)
}
//saveDb();

const updateDb = async () => {
   const Product = mongoose.model('products', ProductSchema)
    let result = await Product.updateOne( 
        { name: 'm88jjjkkk' }, 
        { $set: { price: 5000 } } 
    )

    console.log(result) 

} 
//updateDb()

const listData = async () => {
   const Product = mongoose.model('products', ProductSchema)
    let result = await Product.find();
    //fs.writeFileSync("products.json", JSON.stringify(result, null, 2));
    console.log(result)  

}
//listData()

const deleteData = async () => {
   const Product = mongoose.model('products', ProductSchema)
    let result = await Product.deleteOne({name:"M 4000"});
    console.log(result) 

} 
//deleteData()