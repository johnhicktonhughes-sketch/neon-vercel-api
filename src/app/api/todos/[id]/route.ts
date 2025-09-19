import { NextResponse } from 'next/server';
import { db } from '@/src/db/client';
import { todos } from '@/src/db/schema';
import { eq } from 'drizzle-orm';

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  const id = Number(params.id);
  if (!Number.isInteger(id)) {
    return NextResponse.json({ error: 'Bad id' }, { status: 400 });
  }

  const [row] = await db.delete(todos).where(eq(todos.id, id)).returning();
  if (!row) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
