import { connectDb } from "@/helper/db";
import { User } from "@/models/user";
import { NextResponse } from "next/server";

// connectDb();
// get single user
export async function GET(request, {params}){
    const resolvedUserId = await params;
    const {userId} = resolvedUserId;
            await connectDb();
    const user = await User.findById(userId).select("-password");
    // console.log(user)
    if(!user){
        return NextResponse.json({
            message:"user not found",
            status:false
        })
    }
    return NextResponse.json(user)
}

// delete user from database
export async function DELETE(request,{params} ){
    const resolvedUserId = await  params;
    const {userId} = resolvedUserId;
    try{
              await connectDb();
             const deletedUser= await User.findByIdAndDelete(userId);
             return NextResponse.json({
                message:"user deleted successfully",
                success:true,
             })

    }catch(error){
        // console.log("Error deleting user:", error.message);
        return NextResponse.json({ message: "Error deleting user", error: error.message },
            { status: false, }
        )
    }
}

// update user from database
export async function PUT(request,{params}) {
    // const resolvedUserId = await  params;
    const {userId} =await params;
    const {name, password, about, profileURL} = await request.json()
    // console.log(name, password, about, profileURL);
    try{
     await connectDb();
    const updatedUser=await User.findByIdAndUpdate(userId,{$set:{name,password,about,profileURL}})
    // console.log(updatedUser)

    if (!updatedUser) {
      return NextResponse.json({
        message: "User not found",
        status: false,
      });
    }
    return NextResponse.json({
      message: "User data updated successfully",
      status: true,
      user: updatedUser,
    });

    }catch(error){
    return NextResponse.json({
      message: "Error in updating user",
      status: false,
      error: error.message,
    });
    }
    // return NextResponse.json({name, password, about, profileURL})
}


