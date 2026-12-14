import { NextRequest, NextResponse } from "next/server";

import { todos } from "@/lib/todos";
import { createtodoschema } from "@/lib/todo-validation";

export async function GET(){
    return NextResponse.json(
        {
            todos,

        }
    );
} 

export async function POST(req : NextRequest){
    const body = await req.json().catch(() => null)

    const result = createtodoschema.safeParse(body)
    if ( !result.success ){
        return NextResponse.json(
            {
                message : "invalid input"
    
            },
            {
                status : 400,
            }
        );
    } 
    const todo = {
        id: crypto.randomUUID(),
        title: result.data.title,
        completed : false,
    } 

    todos.push(todo)

    return NextResponse.json(
        {
        message: "Todo created",
        todo,
        },
        {
        status: 201,
        }
    );   
} 

    
