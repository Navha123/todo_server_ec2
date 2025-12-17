import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDb from "./Db/db.js";
import route from './Routes/todoRoute.js';

dotenv.config();

const PORT=process.env.PORT || 5000;
const app=express();

connectDb();

//middle wares
app.use(cors());
app.use(express.json());

//http://localhost:5000/csbs
app.use('/csbs',route);

app.listen(PORT,()=>{
    console.log(`app is listening in ${PORT}`);
})