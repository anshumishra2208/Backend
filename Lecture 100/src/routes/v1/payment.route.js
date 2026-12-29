import express, { Router } from "express"
import { Paymentcontrollers } from "../../controller/index.js";

const paymentRouter = Router();

paymentRouter.get("/",Paymentcontrollers.redundStatus)

export default paymentRouter;