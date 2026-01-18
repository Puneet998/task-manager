import { connectDb } from "@/helper/db";
import { User } from "@/models/user";
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

// connectDb();

export async function POST(request) {
  try {
    await connectDb();

    // Parse JSON data from request
    const data = await request.json();
    const { email, password } = data || {};

    // Validate input
    if (
      !email || !password ||           // null ya undefined
      email.trim() === "" ||           // blank string
      password.trim() === ""
    ) {
      return NextResponse.json(
        {
          message: "Please provide email and password",
          success: false,
        },
        { status: 400 }
      );
    }

    // Find user in database
    const user = await User.findOne({ email: email });
    if (!user) {
      return NextResponse.json(
        {
          message: "User not found!",
          success: false,
        },
        { status: 404 }
      );
    }

    // Match password
    const matched = await bcrypt.compare(password, user.password);
    if (!matched) {
      return NextResponse.json(
        {
          message: "Invalid password!",
          success: false,
        },
        { status: 401 }
      );
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        _id: user._id,
        name: user.name,
        email: user.email,
      },
      process.env.JWT_KEY,
      { expiresIn: "1d" } // token expiry
    );

    // Create response with cookie
    const response = NextResponse.json({
      message: "Login successful!",
      success: true,
      user:user
    });

    response.cookies.set("authToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 24*60*60, // 1 day in seconds
      path: "/",
    });

    // console.log("User:", user);
    // console.log("Token:", token);

    return response;
  } catch (error) {
    return NextResponse.json(
      {
        message: error.message || "Something went wrong!",
        success: false,
      },
      { status: 500 }
    );
  }
}
