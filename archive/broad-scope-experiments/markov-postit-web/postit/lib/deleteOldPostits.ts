import { prisma } from "./prisma"

export const deleteOldPostits = async () => {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    if (process.env.NODE_ENV !== "production") {
        console.log("Running scheduled deletion script");
        console.log("Current date: ", new Date());
        console.log("Deleting postits created before: ", sevenDaysAgo);
    }
  
    const response = await prisma.postit.deleteMany({
      where: {
        deleted: true,
        deletedAt: {
          lt: sevenDaysAgo,
        },
      },
    });

    if (process.env.NODE_ENV !== "production") {
        console.log("Deleted postits: ", response.count);
    }
  };
  