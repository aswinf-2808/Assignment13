import mongoose from "mongoose";

export const connectMongo = async () => {
    try {

        await mongoose.connect("mongodb://127.0.0.1:27017/studentDB");

        console.log("MongoDB Connected");

    } catch (error) {

        console.log(error);

    }
};