import { z } from "zod";

export const createtodoschema = z.object({
    title : z.string().trim().min(1).max(20),
})

export const updatetodoschema = z.object({
    title: z.string().trim().min(1).max(20),
    completed : z.boolean().optional()})

.refine(
    (data) => 
        data.title !== undefined || data.completed !== undefined,
    {
        message: "title is requried "
    }
    
)
