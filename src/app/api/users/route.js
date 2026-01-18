import { connectDb } from "@/helper/db";
import { User } from "@/models/user";
import { NextResponse } from "next/server"
import bcrypt from 'bcryptjs'

// connectDb();


// get Request Function
export async function GET(request) {
    try{
                await connectDb();
       const users = await User.find().select("-password");
           return NextResponse.json(users);

    }catch(error){
        // console.log("Error fetching users:", error.message);
        return NextResponse.json({ message: "Error fetching users", error: error.message },
            { status: 500, }
        )
    }
    // return NextResponse.json(users);
}


// Post Request Function
// Create User
export async function POST(request) {
    // console.log(request.json())
    // fetch user detail from request
    console.log("POST request received to create user");
    const { name, email, password, about, profileURL } = await request.json()
    const user = new User({
        name, email, password, about, profileURL
    })
    try {
                await connectDb();
                console.log("ye chala hai")
        user.password = await bcrypt.hash(user.password,parseInt(process.env.BCRYPT_SALT))
        // console.log(user.password)
        const createdUser = await user.save()
        const Response = NextResponse.json(user,
            { status: 201, }
        )
        return Response;
    } catch (error) {
        console.log(error.message)
        return NextResponse.json({ message: "failed to create user !!", error: error.message },
            { status: 500, }
        )
    }



    // const body = request.body;
    // console.log("Post Request Body:", body);
    // console.log(request.method);
    // console.log(request.headers);
    // console.log(request.nextUrl.pathname)
    // JSON DATA
    // const jsonData = await request.json();
    // console.log("Post Request JSON Data:", jsonData);
    // Text Data
    // const textData = await request.text();
    // console.log("Post Request Text Data:", textData);
    // form Data
    // const formData = await request.formData();
    // console.log("Post Request Form Data:", formData);
    // return NextResponse.json({ message: "User created successfully" });
}


// Delete Request Function
//uri : http://localhost:3000/api/users
//body : { "id": 1 }
//query params : ?name=John Doe&age=30


// export function DELETE(request) {
//     console.log("Delete Request Received");
//     return NextResponse.json({ message: "deleted !!!!!!!!!!!", status: true }, { status: 200, statusText: "Deleted Successfully" });
// }

// Put Request Function
// export function PUT() { }
