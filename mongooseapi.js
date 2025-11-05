const express = require("express");
const Product = require("./mongoosedb");

const app = express();
app.use(express.json());

//connectDB()


app.post("/products", async (req, res) => {
  try {
    let result = await Product.insertOne(req.body);
    res.json(result);
    //res.send(result)
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/products", async (req, res) => {
  try {
    let result = await Product.find();
    res.json(result);
    //res.send(result)
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.put("/products/:id", async (req, res) => {
  try {
    let result = await Product.updateOne(
      { _id: req.params.id },
      { $set: req.body }
    );
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete("/products/:id", async (req, res) => {
  try {
    let result = await Product.deleteOne(
      { _id: req.params.id }
    );
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  } 
});

app.listen(5000, () => {
  console.log("🚀 API running at http://localhost:5000");
});