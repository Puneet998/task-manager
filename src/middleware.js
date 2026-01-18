// import { NextResponse } from "next/server";
// import { NextRequest } from "next/server";

// export function middleware(request){
//     console.log("middleware executed")    
//     const authToken = request.cookies.get("authToken")?.value;
//     if(request.nextUrl.pathname === '/api/login' || request.nextUrl.pathname === '/api/users'){
//         return
//     }
//     const loggedInUserNotAccessPaths = request.nextUrl.pathname === "/login" || 
//                                        request.nextUrl.pathname == "/signup";
//     if(loggedInUserNotAccessPaths){
//         // accessing not secured route
//         if(authToken){
//            return NextResponse.redirect(new URL("/profile/user",request.url))
//         }
//     }else{
//         // accessing secured route
//         if(!authToken){
//             if(request.nextUrl.pathname.startsWith("/api")){
//                 return NextResponse.json({
//                     message:"Access Denied !!",success:false
//                 },{
//                     status:401
//                 })
//             }
//             return NextResponse.redirect(new URL("/login",request.url))
//         }
//     }
//     console.log("authToken",authToken)
//     // return NextResponse.redirect(new URL("/login",request.url))
// }
// export const config={
//     matcher : ["/","/login","/signup","/add-task","/show-tasks","/profile/:path*","/api/:path*"]
// }



// import { NextResponse } from "next/server";
// import { jwtVerify } from "jose";

// const secret = new TextEncoder().encode(process.env.JWT_KEY);

// export async function middleware(request) {
//     // console.log("✅ Middleware executed");
//     const authToken = request.cookies.get("authToken")?.value;
//     const currentPath = request.nextUrl.pathname;

//     // Public (non-protected) paths
//     const publicPaths = ["/login", "/signup", "/api/login","/api/signup"];

//     // 🔹 If visiting login/signup and already logged in → redirect to profile
//     if (publicPaths.includes(currentPath)) {
//         if (authToken) {
//             try {
//                 await jwtVerify(authToken, secret);
//                 return NextResponse.redirect(new URL("/profile/user", request.url));
//             } catch (error) {
//                 // console.log("Invalid token on public route:", error.message);
//             }
//         }
//         return NextResponse.next();
//     }

//     // 🔹 Protected routes
//     if (!authToken) {
//         if (request.nextUrl.pathname.startsWith("/api")) {
//             return NextResponse.json(
//                 { message: "Access Denied !!", success: false },
//                 { status: 401 }
//             );
//         }
//         return NextResponse.redirect(new URL("/login", request.url));
//     }

//     // 🔹 Token verification
//     try {
//         await jwtVerify(authToken, secret);
//         // console.log("✅ Token verified successfully");
//         return NextResponse.next();
//     } catch (error) {
//         // console.log("❌ Token invalid:", error.message);

//         // Delete invalid cookie
//         const response = request.nextUrl.pathname.startsWith("/api")
//             ? NextResponse.json(
//                   { message: "Invalid Token !!", success: false },
//                   { status: 401 }
//               )
//             : NextResponse.redirect(new URL("/login", request.url));

//         response.cookies.delete("authToken");
//         return response;
//     }
// }

// export const config = {
//     matcher: [
//         "/",
//         "/login",
//         "/signup",
//         "/add-task",
//         "/show-tasks",
//         "/profile/:path*",
//         "/api/:path*",
//     ],
// };









import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

const secret = new TextEncoder().encode(process.env.JWT_KEY);

export async function middleware(request) {
    console.log("middleware executed");

    const authToken = request.cookies.get("authToken")?.value;
    const pathname = request.nextUrl.pathname;

    // ✅ Public APIs (no token, no verify)
    if (pathname === "/api/login" || pathname === "/api/users") {
        return NextResponse.next();
    }

    // 🚫 Logged-in user should not access login/signup
    const loggedInUserNotAccessPaths =
        pathname === "/login" || pathname === "/signup";

    if (loggedInUserNotAccessPaths) {
        if (authToken) {
            try {
                await jwtVerify(authToken, secret);
                return NextResponse.redirect(
                    new URL("/profile/user", request.url)
                );
            } catch {
                // invalid token → allow login/signup
                const res = NextResponse.next();
                res.cookies.delete("authToken");
                return res;
            }
        }
        return NextResponse.next();
    }

    // 🔒 Secured routes
    if (!authToken) {
        if (pathname.startsWith("/api")) {
            return NextResponse.json(
                { message: "Access Denied !!", success: false },
                { status: 401 }
            );
        }
        return NextResponse.redirect(new URL("/login", request.url));
    }

    // 🔑 JWT Verification for secured routes
    try {
        await jwtVerify(authToken, secret);
        return NextResponse.next();
    } catch (error) {
        console.log("Invalid Token");

        const response = pathname.startsWith("/api")
            ? NextResponse.json(
                  { message: "Invalid Token !!", success: false },
                  { status: 401 }
              )
            : NextResponse.redirect(new URL("/login", request.url));

        response.cookies.delete("authToken");
        return response;
    }
}

export const config = {
    matcher: [
        "/",
        "/login",
        "/signup",
        "/add-task",
        "/show-tasks",
        "/profile/:path*",
        "/api/:path*",
    ],
};
