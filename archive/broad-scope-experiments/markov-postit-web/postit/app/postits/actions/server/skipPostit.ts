"use server";
import { getErrorMessage } from "@/lib/errorMessages";
import { prisma } from "@/lib/prisma";
import { PostitSchema, TPostit } from "@/lib/types";

export const incrementSkipCount = async (postit: TPostit) => {
    const result = PostitSchema.safeParse(postit)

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
    const updatedPostit = await prisma.postit.update({
      where: { id: postit.id },
      data: {
        skipCount: {
          increment: 1,
        },
      },
    });

    return { success: true, updatedPostit };
  } catch (error) {
    return {
      error: getErrorMessage(error), 
    };
  }
};


