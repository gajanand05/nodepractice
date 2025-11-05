const { dbconnect, client } = require("./db");

// dbconnect()
//   .then(collection => {
//     return collection.find({ Category: "Samsung" }).toArray();
//   })
//   .then(data => {
//     console.log("📦 Products:", data);
//   })
//   .catch(err => {
//     console.error("❌ Error:", err);
//   })
//   .finally(() => {
//     client.close().then(() => console.log("🔒 Connection closed"));
//   });