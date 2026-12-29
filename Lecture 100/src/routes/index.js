import express, { Router } from "express"
import v1Apis from "./v1/index.js"
v1Apis
const route = Router()

route.use("/v1", v1Apis)

export default route