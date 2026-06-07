import { resolve } from 'node:path';
import express from "express";
import type { NextFunction, Request, Response } from "express"
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { PORT } from "./config/config.service";
import { AppError, globalErrorHandler } from "./Common/middleware/globalError";
import authRouter from "./modules/auth/auth.controller";
import { successResponse } from "./Common/utilis/response";
import { createHandler } from 'graphql-http/lib/use/express';
import { Server } from 'socket.io';
import redisService from './Common/services/redis.service';

const app: express.Application = express()
const port: number = Number(PORT)

export const bootstrap = async () => {

    const limiter = rateLimit({
        windowMs: 15 * 60 * 1000,
        limit: 100,
        handler: (req: Request, res: Response, next: NextFunction, options) => {
            throw new AppError("Too many request, retry after 15 minutes", 429)
        },
        legacyHeaders: false
    })

    app.use(express.json())
    app.use(cors(), limiter, helmet())

    // dbConnection()
    await redisService.connect()


    app.get("/", (req: Request, res: Response, next: NextFunction) => {
        successResponse({ res, message: "Welcome to my Social Media app ...." })
    })

    app.use("/auth", authRouter);


    app.use("{/*demo}", (req: Request, res: Response, next: NextFunction) => {
        throw new AppError(`URL ${req.originalUrl} WITH METHOD ${req.method} IS NOT FOUND`, 404)
    })

    app.use(globalErrorHandler)

    const httpServer = app.listen(port, () => {
        console.log(`your app is running at ${PORT}`)
    })


    const io = new Server(httpServer, {
        cors: { origin: "*" }
    })

    io.on("connection", (socket) => {
        console.log(socket.id)
    

    socket.on("saiHello", (data, cb) => {
        console.log(data)
        socket.emit("saiHelloBE", "Hello from BackEnd")

    })

})


}