'use client';

import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Navbar } from '@/components/layout/navbar';
import { Card, CardContent, CardHeader, CardTitle, Button } from '@/components/ui';
import { Users, TrendingUp, ArrowUpRight, ArrowDownLeft } from 'lucide-react';

const SAMPLE_GROUP = {
  id: '1',
  name: 'Roommates',
  category: 'Household',
  memberCount: 4,
  totalExpenses: 450000,
  members: [
    { id: '1', name: 'You', balance: -5000 },
    { id: '2', name: 'Alice', balance: 15000 },
    { id: '3', name: 'Bob', balance: -8000 },
    { id: '4', name: 'Charlie', balance: -2000 },
  ],
  recentExpenses: [
    { id: '1', title: 'Groceries', amount: 450000, payer: 'You', date: '2024-01-15' },
    { id: '2', title: 'Utilities', amount: 300000, payer: 'Alice', date: '2024-01-14' },
  ],
};

export default function GroupDetail() {
  const params = useParams();
  const router = useRouter();
  const groupId = params.id;

  return (
    <>
      <Navbar />
      <main className="bg-sv-dark min-h-screen py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h1 className="text-4xl font-bold mb-2">{SAMPLE_GROUP.name}</h1>
              <p className="text-sv-text-secondary">{SAMPLE_GROUP.category} · {SAMPLE_GROUP.memberCount} members</p>
            </div>
            <div className="flex gap-3">
              <Link href={`/expenses/new?group=${groupId}`}>
                <Button>+ Add Expense</Button>
              </Link>
              <Button variant="outline">Invite Members</Button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <Card>
              <CardContent className="pt-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sv-text-secondary text-sm mb-1">Total Expenses</p>
                    <p className="text-2xl font-bold">₹{(SAMPLE_GROUP.totalExpenses / 100).toFixed(2)}</p>
                  </div>
                  <TrendingUp className="text-sv-lime" size={24} />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sv-text-secondary text-sm mb-1">Members</p>
                    <p className="text-2xl font-bold">{SAMPLE_GROUP.memberCount}</p>
                  </div>
                  <Users className="text-sv-violet" size={24} />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sv-text-secondary text-sm mb-1">Your Balance</p>
                    <p className={`text-2xl font-bold ${SAMPLE_GROUP.members[0].balance < 0 ? 'text-sv-error' : 'text-sv-success'}`}>
                      ₹{(SAMPLE_GROUP.members[0].balance / 100).toFixed(2)}
                    </p>
                  </div>
                  {SAMPLE_GROUP.members[0].balance < 0 ? (
                    <ArrowDownLeft className="text-sv-error" size={24} />
                  ) : (
                    <ArrowUpRight className="text-sv-success" size={24} />
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Members & Balances</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {SAMPLE_GROUP.members.map(member => (
                    <div key={member.id} className="flex justify-between items-center bg-sv-elevated rounded p-3">
                      <span className="font-medium">{member.name}</span>
                      <span className={member.balance > 0 ? 'text-sv-success' : 'text-sv-error'}>
                        ₹{(member.balance / 100).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recent Expenses</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {SAMPLE_GROUP.recentExpenses.map(expense => (
                    <div key={expense.id} className="flex justify-between items-center bg-sv-elevated rounded p-3">
                      <div>
                        <p className="font-medium">{expense.title}</p>
                        <p className="text-xs text-sv-text-secondary">{expense.payer} paid • {expense.date}</p>
                      </div>
                      <span className="font-semibold">₹{(expense.amount / 100).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </>
  );
}
