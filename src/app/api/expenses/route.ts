import { db } from '@/db';
import { expenses, expenseShares } from '@/db/schema';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { title, description, amountPaise, category, groupId, payerId, splitMethod } = await req.json();

    if (!title || !amountPaise || !groupId || !payerId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const expense = await db.insert(expenses).values({
      title,
      description: description || '',
      amountPaise,
      category,
      groupId,
      payerId,
      splitMethod: splitMethod || 'equal',
      currency: 'INR',
    }).returning();

    return NextResponse.json(
      {
        message: 'Expense created successfully',
        expenseId: expense[0].id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Expense creation error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
