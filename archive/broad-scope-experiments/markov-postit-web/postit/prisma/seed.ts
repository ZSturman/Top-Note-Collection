import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
const postit = await prisma.postit.upsert({
    where: {
        id: 1,
        },
    update: {},
    create: {
        content: "Hello World",
        
    },
});
console.log({postit});
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
