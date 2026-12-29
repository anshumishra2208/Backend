import express from "express"
import route from "./src/routes/index.js";

const app = express();

app.use("/api",route)

app.listen(8000,()=>{
    console.log("server is running...");
})