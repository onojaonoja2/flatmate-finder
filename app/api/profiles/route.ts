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

