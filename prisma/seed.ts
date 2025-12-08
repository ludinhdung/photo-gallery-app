// prisma/seed.ts
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
    await prisma.image.create({
        data: {
            url: "https://picsum.photos/seed/seed1/600/400",
            comments: { create: [{ text: "Nice!" }, { text: "Lovely!" }] },
        },
    });

    await prisma.image.create({
        data: {
            url: "https://picsum.photos/seed/seed2/600/400",
            comments: { create: [{ text: "Great shot!" }] },
        },
    });

    console.log("Seed finished");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
