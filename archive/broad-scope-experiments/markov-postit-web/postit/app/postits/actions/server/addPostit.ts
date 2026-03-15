"use server";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { getErrorMessage } from "@/lib/errorMessages";
import { PostitSchema } from "@/lib/types";

export const addPostit = async (newPostit: unknown) => {
  const result = PostitSchema.safeParse(newPostit)
    
  if (!result.success) {
    let errorMessage = ""

    result.error.issues.forEach((issue) => {
      errorMessage = errorMessage + issue.path[0] + ': ' + issue.message + '. ' + "\n"
    })

    return {
      error: errorMessage
    }
  }

  try {
    await prisma.postit.create({
      data: result.data
    });
  } catch (error) {
    return {
      error: getErrorMessage(error), 
    };
  }

  revalidatePath("/postits");
};
