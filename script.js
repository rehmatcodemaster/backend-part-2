// const fs = require('node:fs');

// fs.appendFile("Hey.txt" , "Rehmat is here Bro",function(err){
//     if(err){
//         console.log(err);
//     }
//     else{
//         console.log("File is created successfully");
//     }
// })

// fs.rename('hey.txt', './hello.txt', function (err) {
//     if (err) {
//         console.log(err);
//     } else {
//         console.log("File is renamed successfully");
//     }
// }) 



// fs.copyFile("hello.txt", "./copy2/hello.txt", function (err) {
//   if (err) {
//     console.log(err.message);
//   } else {
//     console.log("File is copied successfully");
//   }
// });
// fs.unlink("hello.txt",function(err){
//     if(err){
//         console.log(err);
//     }    else{
//         console.log("File is deleted successfully");
//     }
// })

// fs.rmdir("./copy",{recursive:true}, function(err){
//     if(err){
//         console.log(err);
//     }    else{
//         console.log("Directory is deleted successfully");
//     }
// })


// try {
//   const data = fs.readFileSync("hello.txt", "utf8");
//   console.log(data);
// } catch (err) {
//   console.log(err);
// }

// fs.mkdir("myFolder", (err) => {
//   if (err) {
//     console.log(err);
//   } else {
//     console.log("Folder created successfully");
//   }
// });

// fs.mkdir("myFolder/subFolder", { recursive: true }, (err) => {
//   if (err) {
//     console.log(err);
//   } else {
//     console.log("Folder created successfully");
//   }
// });

const http = require("http");


const server = http.createServer((req, res) => {
//   res.writeHead(200, { "Content-Type": "text/html" });
//   res.write("<h1>Hello World</h1>");
  res.end("Hello Rehmat  World");
}).listen(3000, () => {
  console.log("Server is running on port 3000");
});

//  const server = http.createServer(function(req, res) {
//   res.writeHead(200, { "Content-Type": "text/html" });
//   res.write("<h1>Hello World</h1>");
//   res.end();
// }).listen(3000, () => {
//   console.log("Server is running on port 3000");
// });