import { NextResponse } from 'next/server';
import { db } from '@/src/db/client';
import { todos } from '@/src/db/schema';
import { desc, eq } from 'drizzle-orm';
import { z } from 'zod';

export async function GET() {
  const rows = await db.select().from(todos).orderBy(desc(todos.createdAt));
  return NextResponse.json(rows);
}

const CreateTodo = z.object({ title: z.string().min(1).max(200) });

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const parsed = CreateTodo.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  }
  const [row] = await db.insert(todos).values({ title: parsed.data.title }).returning();
  return NextResponse.json(row, { status: 201 });
}
