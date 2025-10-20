import { db } from '@/db';
import { profiles } from '@/db/schema';
import { NextRequest, NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { fullName, ageOrOccupation, location, bio, linkedInUrl } = body;

  // Generate profile image using UI Avatars (based on name)
  const profileImage = `https://ui-avatars.com/api/?name=${encodeURIComponent(fullName)}&background=random&size=128`;

  const newProfile = await db.insert(profiles).values({
    fullName,
    ageOrOccupation,
    location,
    bio,
    linkedInUrl,
    profileImage,
  }).returning();

  return NextResponse.json(newProfile[0], { status: 201 });
}

export async function GET() {
  const allProfiles = await db.select().from(profiles);
  return NextResponse.json(allProfiles);
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  const { id, ...updates } = body;

  await db.update(profiles).set(updates).where(eq(profiles.id, id));
  const updated = await db.select().from(profiles).where(eq(profiles.id, id));
  return NextResponse.json(updated[0]);
}

export async function DELETE(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const id = parseInt(searchParams.get('id') || '0');

  await db.delete(profiles).where(eq(profiles.id, id));
  return NextResponse.json({ message: 'Deleted' });
}