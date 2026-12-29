import express, { Router } from "express"
import Userrouter from "./users.route.js"
import paymentRouter from "./payment.route.js"
import productRouter from "./products.route.js"


const v1Apis = Router()

v1Apis.use("/users",Userrouter)
v1Apis.use("/payments",paymentRouter)
v1Apis.use("/products",productRouter)

export default v1Apis;