import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { imageId, text } = body;

        if (!imageId || !text) {
            return NextResponse.json(
                { error: "Image ID and text are required" },
                { status: 400 }
            );
        }

        const image = await prisma.image.findUnique({
            where: { id: parseInt(imageId) },
        });

        if (!image) {
            return NextResponse.json(
                { error: "Image not found" },
                { status: 404 }
            );
        }

        const comment = await prisma.comment.create({
            data: {
                imageId: parseInt(imageId),
                text: text.trim(),
            },
        });

        return NextResponse.json(comment, { status: 201 });
    } catch (err) {
        return NextResponse.json(
            { error: "Failed to create comment" },
            { status: 500 }
        );
    }
}
