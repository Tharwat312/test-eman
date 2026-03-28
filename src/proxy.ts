import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export async function proxy(req: NextRequest) {
    const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET })
    if (!!token) {
        return NextResponse.next()
    }
    return NextResponse.redirect(`${process.env.NEXTAUTH_URL}/Login`)
}

export const config ={
    matcher: ["/cart"],
}


// import { getToken } from "next-auth/jwt";
// import { NextRequest, NextResponse } from "next/server";

// export async function middleware(req: NextRequest) {
//     const token = await getToken({
//         req,
//         secret: process.env.NEXTAUTH_SECRET
//     });

//     if (token) {
//         return NextResponse.next();
//     }

//     return NextResponse.redirect(
//         new URL("/login", req.url)
//     );
// }

// export const config = {
//     matcher: ["/cart"],
// };