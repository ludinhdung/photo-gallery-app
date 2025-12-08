import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
    try {
        const images = await prisma.image.findMany({
            orderBy: { createdAt: "desc" },
            include: {
                comments: {
                    select: {
                        text: true
                    }
                }
            }
        });
        return NextResponse.json(images);
    } catch (err) {
        return NextResponse.json(
            { error: "Failed to fetch images" },
            { status: 500 }
        );
    }
}

export async function POST(req: Request) {
    try {
        const formData = await req.formData();
        const file = formData.get("img") as File | null;

        if (!file) {
            return NextResponse.json(
                { error: "Image file is required" },
                { status: 400 }
            );
        }

        const validExtensions = [".jpg", ".jpeg", ".png", ".webp", ".svg"];

        const fileExtension = file.name.toLowerCase().substring(file.name.lastIndexOf("."));

        if (!validExtensions.includes(fileExtension)) {
            return NextResponse.json(
                { error: "File must be an image" },
                { status: 400 }
            );
        }

        const seed = Date.now();
        const width = 600;
        const height = 400;
        const picsumUrl = `https://picsum.photos/seed/${seed}/${width}/${height}`;

        const image = await prisma.image.create({ data: { url: picsumUrl } });
        return NextResponse.json(image, { status: 201 });
    } catch (err) {
        return NextResponse.json(
            { error: "Failed to upload image" },
            { status: 500 }
        );
    }
}
