"use server"

import {currentUser} from "@clerk/nextjs/server";
import {prisma} from "@/lib/db";
import type {User} from "@/lib/generated/prisma/client";

export async function onBoard(){
    const clearlUser = await currentUser();

    if(!clearlUser) throw new Error("Unauthorized!");

    const email = clearlUser.emailAddresses[0].emailAddress ?? null;
    
    return prisma.user.upsert({
        where:{clearId: clearlUser.id},
        create:{

            clearId: clearlUser.id,
            email,
            firstName: clearlUser.firstName,
            lastName: clearlUser.lastName,
            imageUrl: clearlUser.imageUrl,

        },
        update:{
            email,
            firstName: clearlUser.firstName,
            lastName: clearlUser.lastName,
            imageUrl: clearlUser.imageUrl,
        }
    })
}