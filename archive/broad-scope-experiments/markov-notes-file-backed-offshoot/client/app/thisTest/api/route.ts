import { NextResponse } from "next/server";


export async function GET(request: Request) {

    const origin = request.headers.get("origin");

    const res = await fetch(`/api/notes/:title`);
    const note = await res.json()

    console.log('note:', note);

    return new NextResponse(JSON.stringify(note), {
        headers: { 
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": origin ||  "*",
        },
    });
}
