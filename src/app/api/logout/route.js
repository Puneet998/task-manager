import { NextResponse } from "next/server";

export async function POST() {
  const response = NextResponse.json({
    message: "Logged out !!",
    success: true,
  });

  // 👇 Cookie ko correctly delete karne ka best way
  response.cookies.set("authToken", "", {
    httpOnly: true,
    expires: new Date(0),
    path: "/",       // same as set karte time
    secure: true,    // optional but recommended
  });

  return response;
}
