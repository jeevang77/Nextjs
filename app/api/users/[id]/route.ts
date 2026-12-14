import { NextResponse, NextRequest } from "next/server";

type Context ={ params: Promise<{
    id:string;
}>
}

export async function GET(req: NextResponse, {params} : Context){
    const {id } = await params;

    return NextResponse.json({
        userId : id
    });
}