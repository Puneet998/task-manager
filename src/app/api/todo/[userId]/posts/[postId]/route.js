import { NextResponse } from "next/server";

export async function GET(request, { params }) {
    // ✅ params ko await karo
    const resolvedParams = await params;
    const { userId, postId } = resolvedParams;

    console.log("Fetching post with ID:", postId, "for user with ID:", userId);

    return NextResponse.json(resolvedParams);
}
