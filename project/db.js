const { MongoClient } = require("mongodb");
const uri = "mongodb://localhost:27017/"; 
const client = new MongoClient(uri);

async function dbconnect() {
  await client.connect();
  console.log("✅ Connected to MongoDB");

  const db = client.db("e-comm"); // choose/create database
  return db.collection("products"); // return collection
}

module.exports = dbconnect