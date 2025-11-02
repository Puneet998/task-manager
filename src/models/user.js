import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:String,
    email:{
        type:String,
                unique:true,
        required:[true,"Email Required !"],
    },
    password:{
        type:String,
        required:[true,"password Required !"]
    },
    about:String,
    profileURL:String,
})

export const User = mongoose.models.users || mongoose.model("users",userSchema);

