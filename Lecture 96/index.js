import express from "express"

const server = express();

server.get("/",(req,res)=>{
    
    console.log("request arrives");
    // res.end("this is response")
    res.json({name : "anshu", age : 20, gender : "male"})
})

// server.listen(8000,()=>{
//     console.log("server is ready to listen incoming calls...");
// })