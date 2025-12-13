import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    // TODO: Replace with authenticated user ID
    const userId = 1;

    const notes = await prisma.note.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });

    return new Response(JSON.stringify(notes), { status: 200 });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: "Failed to fetch notes" }), { status: 500 });
  }
}

export async function POST(req) {
  try {
    const { title, content } = await req.json();
    if (!title || !content) {
      return new Response(JSON.stringify({ error: "All fields are required" }), { status: 400 });
    }

    // TODO: Replace with authenticated user ID
    const userId = 1;

    const note = await prisma.note.create({
      data: { title, content, userId },
    });

    return new Response(JSON.stringify(note), { status: 201 });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: "Failed to create note" }), { status: 500 });
  }
}
