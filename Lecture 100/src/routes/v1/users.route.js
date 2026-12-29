import express, { Router } from "express"
import * as userController from "../../controller/user.controller.js"

const Userrouter = Router()

Userrouter.get("/",userController.getUser)
Userrouter.post("/",()=>{})

export default Userrouter