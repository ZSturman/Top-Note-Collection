import { prisma } from "@/lib/prisma";
import { revalidateTag } from "next/cache";
import { getErrorMessage } from "@/lib/errorMessages";
import { PostitSchema } from "@/lib/types";

export async function getPostits() {
  try {
    return await prisma.postit.findMany({
      orderBy: {
        dateCreated: "desc",
      },
    });
  } catch (error) {
    return {
      error: getErrorMessage(error),
    };
  }
}
