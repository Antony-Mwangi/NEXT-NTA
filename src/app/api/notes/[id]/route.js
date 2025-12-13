import { prisma } from "@/lib/prisma";

export async function GET(req, { params }) {
  const { id } = params;
  try {
    const note = await prisma.note.findUnique({ where: { id: Number(id) } });
    if (!note) return new Response(JSON.stringify({ error: "Note not found" }), { status: 404 });
    return new Response(JSON.stringify(note));
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: "Server error" }), { status: 500 });
  }
}

export async function PUT(req, { params }) {
  const { id } = params;
  try {
    const { title, content } = await req.json();
    const updatedNote = await prisma.note.update({
      where: { id: Number(id) },
      data: { title, content },
    });
    return new Response(JSON.stringify(updatedNote));
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: "Server error" }), { status: 500 });
  }
}
