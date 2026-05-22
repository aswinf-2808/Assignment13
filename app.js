import express from "express";

import { connectMongo } from "./config/mongoConfig.js";

import "./config/mysqlConfig.js";

import studentRoutes from "./routes/studentRoutes.js";

const app = express();

app.use(express.json());

connectMongo();

app.use(studentRoutes);

const PORT = 3000;

app.listen(PORT, ()=>{

    console.log(`Server Running on Port ${PORT}`);

});