import { NextResponse, NextRequest } from "next/server";
import { todos } from "@/lib/todos";
import { updatetodoschema } from "@/lib/todo-validation";
import { NEXT_CACHE_REVALIDATED_TAGS_HEADER } from "next/dist/lib/constants";


type Context ={ 
    params: Promise<{
        id:string;
}>;
};

export async function GET(req: NextRequest, {params} : Context){
    const {id} = await params
    const todo = todos.find((todo) => todo.id === id);
    if(!todo){
        return NextResponse.json(
        {
            message : "todo not found"
        },
        {
            status : 404
        }

    )
    }
    return NextResponse.json({todo})
}

export async function PATCH(req:NextRequest, {params}: Context){
    const {id} = await params;

    const body = await req.json().catch(() => null)
    const  result = updatetodoschema.safeParse(body)

    if(!result.success){
        return NextResponse.json(
            {
                message:"invalid input"
            },
            {
                status : 400
            }
        );
    };

    const todo = todos.find((todo) => todo.id === id);

    if(!todo){
        return NextResponse.json(
            {
                message: "todo not found"
            },
            {
                status : 404
            }
        )
    }

    Object.assign(todo, result.data)

    return NextResponse.json({
        message: "todo updated",
        todo,
    })
}


export async function DELETE(req:NextRequest, {params}:Context){
    const {id} = await params

    const index = todos.findIndex((todo) => todo.id === id);

    if (index === -1) {
        return NextResponse.json(
            {
                message: "todo not found"
            },
            {
                status : 404
            }
        )
    }
    todos.splice(index, 1)

    return NextResponse.json({
        message : "todo deleted",    
    })
}