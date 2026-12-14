import { NextRequest, NextResponse } from "next/server";

export async function POST(req : NextRequest){

    const body = await req.json()

    return NextResponse.json({
        received : body
    });

}


export async function GET(req : NextRequest){
    const name = req.nextUrl.searchParams.get("name");

    const page = req.nextUrl.searchParams.get("page");

    return NextResponse.json({
        name,
        page,
    });
}