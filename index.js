// var fs = require('fs')
// fs.writeFileSync('hello.js','my first file in node js')
// var a = 'testing node';
// console.log(a);

// console.log('>>',__dirname);
// console.log('>>',__filename);

// var fsdirefileload = require('fs').writeFileSync;
// fsdirefileload('hellotwo.js','second file use with direct write method')

// var http = require('http');
// http.createServer((req,resp) => {
//  resp.write("<h1> My first program in node js </h1>");
//  resp.end();
// }).listen(5000)

// var http = require('http');
// var data = require('./data');

// http.createServer((req,resp) => {
//  resp.writeHead(200,{'Content-Type':'application/json'});
//  resp.write(JSON.stringify(data));
//  resp.end();
// }).listen(5000)

// var colors = require('colors');
// console.log('My text Color'.red)
// console.log('first nodemon user')
// console.log('first nodemon user')
// console.log('user nodemon user')
// var files = process.argv;
// const path = require('path');
// const filePath = path.join(__dirname, 'hello.js');
// var fs = require('fs');
// console.log(fs.readFile(filePath, 'utf8'));

// var files = process.argv;
//fs.writeFileSync(files[2],'my first file in node js')
//fs.unlinkSync(files[2],'my first file in node js')
//console.log(process.argv)
//onst path = require('path');
const fs = require('fs');
const path = require('path');
const express = require('express');
const { dbconnect } = require('./project/db');
const app = express();

// app.get('',(req,res)=>{
//    //console.log(req.query.test);
//    res.send('<h1>My First Heading</h1>');
// }) 
 //console.log('>>',__filename);

// app.get('/about',(req,res)=>{
//    //console.log(req.query.test);
//    fs.readFile(path.join(__dirname, 'about.html'), 'utf8', (err, data) => {
//     if (err) return res.status(500).send('Error loading about page');
//     res.send(data);
//   });
// }) 

// try {
//   const data = fs.readFileSync('example.txt', 'utf8');
//   console.log('File content:', data);
// } catch (err) {
//   console.error('Error reading file:', err);
// }

app.set('view engine', 'ejs');

const user = {
  name: "Gajanand",
  age: 25,
  skills: ["Node.js", "Express", "MongoDB"]
};

app.get('/', (req, res) => {
  res.render('index', { userData: user });
});

app.get('/login', (req, res) => {
  res.render('login');
});

const publicpath = path.join(__dirname,'public');
app.use(express.static(publicpath))

app.get('',(req,resp)=>{
  resp.sendFile(`${publicpath}/index.html`)
});

app.get('/help',(req,resp)=>{
  resp.sendFile(`${publicpath}/help.html`)
});

console.log(publicpath)
// 
app.get('/', function(req, res) {
 res.send(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Express Example</title>
      </head>
      <body>
        <h1>Hello from Express!</h1>
        <p>This HTML is being sent directly from res.send().</p>
        <a href="/about">About Us</a>
      </body>
    </html>
  `);
});

function checkAuth(req, res, next) {
  if (req.query.token === '123') {
    next(); // allow access
  } else {
    res.status(403).send('Forbidden');
  }
}

app.get('/dashboard', checkAuth, (req, res) => {
  res.send('Welcome to Dashboard');
});

// app.get('/profile', checkAuth, (req, res) => {
//   res.send('Your Profile');
// });


app.listen(4300);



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

const updateData = require('./project/update');
const deletetdata = require('./project/delete');
//const insertdata = require('./project/insert');
const dbConnect = require('./project/db');
const main = async () => {
  let data = await dbConnect();
  data = await data.find().toArray();
  console.log(data)
}
//main();
updateData(); 
//deletetdata();