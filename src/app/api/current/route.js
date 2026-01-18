// import { NextResponse } from "next/server";
// import jwt from 'jsonwebtoken'
// import { User } from "@/models/user";
// import { connectDb } from "@/helper/db";

// connectDb()


// export async function GET(request){
//     const authToken = await request.cookies.get("authToken")?.value
    
//         if (!authToken) {
//       return NextResponse.redirect(new URL("/login", request.url));
//     }
//     console.log("authToken",authToken);
//     const data = jwt.verify(authToken,process.env.JWT_KEY);
//     console.log(data)
//     if(!data){
//       const response = NextResponse.redirect(new URL("/login", request.url));
//         response.cookies.delete("authToken")
//         return response
//     }
//     const user = await User.findById(data._id).select("-password")
//     return NextResponse.json(user)
// }


import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { User } from "@/models/user";
import { connectDb } from "@/helper/db";

// connectDb();

export async function GET(request) {
  try {
     await connectDb();

    const authToken = request.cookies.get("authToken")?.value;

    if (!authToken) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    // ✅ Verify token safely
    const data = jwt.verify(authToken, process.env.JWT_KEY);

    // console.log(data)

    if (!data || !data._id) {
      const response = NextResponse.redirect(new URL("/login", request.url));
      response.cookies.delete("authToken");
      return response;
    }

    // ✅ Get user data without password
    const user = await User.findById(data._id).select("-password");

    if (!user) {
      const response = NextResponse.redirect(new URL("/login", request.url));
      response.cookies.delete("authToken");
      return response;
    }

    return NextResponse.json(
      user,
 );
  } 
  catch (error) {
    // console.error("❌ Token verification failed:", error.message);
    const response = NextResponse.redirect(new URL("/login", request.url));
    response.cookies.delete("authToken");
    return response;
  }
}
