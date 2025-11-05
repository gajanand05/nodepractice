const express = require('express');
const dbConnect = require('./project/db');
const mongodb = require('mongodb');
const app = express();

app.use(express.json())
app.get('',async(req,resp)=>{
    let data = await dbConnect()
    data = await data.find().toArray();
    //console.log(data);
    resp.send(data)
})

app.post('',async(req,resp)=>{
    console.log(req.body);
    let data = await dbConnect()
    data = await data.insertOne(req.body);
    //data = await data.insertOne({name:'PUMA 10',Category:"PUMA"});
    //console.log(data);
    resp.send(data)
})

// app.put('',async(req,resp)=>{
//     console.log(req.body);
//     let data = await dbConnect()
//     data = await data.updateOne({name:req.body.name},{$set:req.body});
//     //data = await data.insertOne({name:'PUMA 10',Category:"PUMA"});
//     //console.log(data);
//     resp.send(data)
// })
// second option update query
app.put('/:xyz',async(req,resp)=>{
    console.log(req.params.xyz);
    let data = await dbConnect()
    data = await data.updateOne({name:req.params.xyz},{$set:req.body});
    //data = await data.insertOne({name:'PUMA 10',Category:"PUMA"});
    //console.log(data);
    resp.send({'data':data})
})

app.delete('/:id',async(req,resp)=>{
    console.log(req.params.xyz);
    let data = await dbConnect()
     const result = await data.deleteOne({ _id: new mongodb.ObjectId(req.params.id) });
    resp.send('data')
})
app.listen(3500);