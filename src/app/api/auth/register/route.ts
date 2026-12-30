import { createUser, getUserByEmail } from '@/lib/auth';
import { db } from '@/db';
import { profiles } from '@/db/schema';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { email, pseudonym, password } = await req.json();

    if (!email || !pseudonym || !password) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const existingUser = await getUserByEmail(email);
    if (existingUser) {
      return NextResponse.json(
        { error: 'Email already registered' },
        { status: 409 }
      );
    }

    const user = await createUser(email, pseudonym, password);

    // Create profile for the user
    await db.insert(profiles).values({
      userId: user[0].id,
    });

    return NextResponse.json(
      {
        message: 'User created successfully',
        userId: user[0].id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
