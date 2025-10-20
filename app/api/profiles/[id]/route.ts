import { db } from '@/db';
import { profiles } from '@/db/schema';
import { NextRequest, NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const numericId = parseInt(id);
  const profile = await db.select().from(profiles).where(eq(profiles.id, numericId));
  if (profile.length === 0) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(profile[0]);
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const numericId = parseInt(id);
  const updates = await req.json();
  await db.update(profiles).set(updates).where(eq(profiles.id, numericId));
  const updated = await db.select().from(profiles).where(eq(profiles.id, numericId));
  return NextResponse.json(updated[0]);
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const numericId = parseInt(id);
  await db.delete(profiles).where(eq(profiles.id, numericId));
  return NextResponse.json({ message: 'Deleted' });
}