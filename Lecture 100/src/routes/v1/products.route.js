import express, { Router } from "express"

const productRouter = Router()

productRouter.use("/",(req,res)=>{
    res.send("product router...")
})

export default productRouter;