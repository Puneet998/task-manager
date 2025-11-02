import mongoose from "mongoose";
import {User} from "../models/user.js";

const config = {
        isConnected:0,
}

export const connectDb = async () => {
        if(config.isConnected){
                return
        }
       try{
               const { connection } = await mongoose.connect(process.env.MONGO_DB_URL,{
                dbName:"next_project"
               });

               console.log("MongoDB connected:",connection.host);
        //        console.log(connection.readyState)
               config.isConnected=connection.readyState
       }catch(error){
               console.error("MongoDB connection error:", error);
       }
}