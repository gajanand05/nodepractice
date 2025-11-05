const dbConnect = require('./db');
const insertd = async () => {
  let data = await dbConnect();
  const result = await data.insertOne({name:"USA 55",Category:"News"})
  console.log(result)
}
module.exports = insertd;