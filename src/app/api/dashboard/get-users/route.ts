import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(){
    try{
        const users = await prisma.user.findMany({
            select:{
            id:true,
            firstName:true,
            lastName:true,
            email:true,
            createdAt:true,
            }
        })
    if(users){
        return NextResponse.json(
            {
                message:"All users successfully fetched",
                data:users,
                status:true
            },
            {status:200}
        )
    }
    }catch(e){
         return NextResponse.json(
            {
                message:e,
                status:false
            },
            {status:400}
         )
    }
    
}