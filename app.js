import dotenv from "dotenv";
dotenv.config({path: `.env.${process.env.NODE_ENV || 'development'}.local`});

// ----------- // ----------- // ----------- //

import connectToDB from "./db/config.js";
connectToDB();

// ----------- // ----------- // ----------- //

import express from "express"
const app = express();
import cors from "cors";
import cookieParser from "cookie-parser"

// ----------- // ----------- // ----------- //

import userRouter from "./routes/user.routes.js"
import captainRouter from "./routes/captain.routes.js"

// ----------- // ----------- // ----------- //

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(cookieParser())

// ----------- // ----------- // ----------- //

app.get('/', (req,res) => res.send('hello world'))

app.use('/users', userRouter);
app.use('/captains', captainRouter)

// ----------- // ----------- // ----------- //

export default app;