import {getDictionary} from "@/app/lib/dictionary";
import {NextResponse} from "next/server";

export async function GET() {
    let body: string[] | null

    try {
        body = await getDictionary("")
    } catch {
        return NextResponse.json({status: 500, statusText: "Internal Server Error1"})
    }

    if (body.length === 0) return NextResponse.json({status: 404, statusText: "Not Found"})
}