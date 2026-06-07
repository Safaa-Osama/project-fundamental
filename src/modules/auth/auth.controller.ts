import { Router } from "express";
import AS from "./auth.service"
import { validation } from "../../Common/middleware/validation";
import * as AV from "./auth.validation";
import { successResponse } from "../../Common/utilis/response";



const authRouter = Router()

authRouter.get("/",(req,res)=>{
successResponse({res,message:"Auth Page"})
})

export default authRouter