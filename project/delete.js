const dbConnect = require('./db');
const deleteData = async () => {
  let data = await dbConnect();
  const result = await data.deleteOne({name:"USA 55"})
  console.log(result)
}
module.exports = deleteData; 