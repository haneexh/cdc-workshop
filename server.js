const express = require("express");
const port = process.env.PORT || 3000;
const app=express();
app.use(express.static("frontend"));

console.log("i am in server");
console.log("i am from earth");
app.listen(port,function(){
    console.log("server is running on port: http://localhost:"+port)
});