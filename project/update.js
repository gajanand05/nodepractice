const dbConnect = require('./db');
const updateData = async () => {
  let data = await dbConnect();
  const result = await data.updateOne({name:"M 40"},{$set:{name:'M 4000'}})
  console.log(result)
}
module.exports = updateData; 