"use server";
import { getErrorMessage } from "@/lib/errorMessages";
import { prisma } from "@/lib/prisma";
import { PostitSchema, TPostit } from "@/lib/types";

export const softDeletePostit = async (postit: TPostit) => {
  const result = PostitSchema.safeParse(postit);
  if (!result.success) {
    let errorMessage = "";
    result.error.issues.forEach((issue) => {
      errorMessage =
        errorMessage + issue.path[0] + ": " + issue.message + ". " + "\n";
    });
    return {
      error: errorMessage,
    };
  }

  try {
    await prisma.postit.update({
      where: { id: postit.id },
      data: {
        deleted: true,
      },
    });

    return { success: true };
  } catch (error) {
    return {
      error: getErrorMessage(error),
    };
  }
};

export const hardDeletePostit = async (postit: TPostit) => {
  const result = PostitSchema.safeParse(postit);
  if (!result.success) {
    let errorMessage = "";
    result.error.issues.forEach((issue) => {
      errorMessage =
        errorMessage + issue.path[0] + ": " + issue.message + ". " + "\n";
    });
    return {
      error: errorMessage,
    };
  }

  try {
    await prisma.postit.delete({
      where: { id: postit.id },
    });

    return { success: true };
  } catch (error) {
    return {
      error: getErrorMessage(error),
    };
  }
};
