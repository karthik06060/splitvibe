import { db } from '@/db';
import { groups, groupMembers } from '@/db/schema';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { name, category, description, ownerId } = await req.json();

    if (!name || !ownerId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const group = await db.insert(groups).values({
      name,
      category: category || 'friends',
      description: description || '',
      ownerId,
    }).returning();

    // Add owner as member
    await db.insert(groupMembers).values({
      groupId: group[0].id,
      userId: ownerId,
      role: 'owner',
    });

    return NextResponse.json(
      {
        message: 'Group created successfully',
        groupId: group[0].id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Group creation error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
