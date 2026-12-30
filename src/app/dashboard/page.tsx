'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Navbar } from '@/components/layout/navbar';
import { Button, Card, CardContent, CardHeader, CardTitle } from '@/components/ui';
import { TrendingUp, Users, ArrowUpRight, ArrowDownLeft } from 'lucide-react';

interface User {
  id: string;
  email: string;
  pseudonym: string;
}

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalExpenses: 0,
    amountOwed: 0,
    amountReceivable: 0,
    activeGroups: 0,
  });

  useEffect(() => {
    const userId = localStorage.getItem('userId');
    const userEmail = localStorage.getItem('userEmail');
    const pseudonym = localStorage.getItem('pseudonym');

    if (!userId) {
      router.push('/login');
      return;
    }

    setUser({ id: userId, email: userEmail || '', pseudonym: pseudonym || '' });
    setLoading(false);
  }, [router]);

  if (loading || !user) {
    return <div className="bg-sv-dark min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <>
      <Navbar />
      <main className="bg-sv-dark min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-bold mb-2">Welcome, {user.pseudonym}</h1>
              <p className="text-sv-text-secondary">{user.email}</p>
            </div>
            <div className="flex gap-3">
              <Link href="/groups/new">
                <Button>+ New Group</Button>
              </Link>
              <Link href="/expenses/new">
                <Button variant="outline">+ Add Expense</Button>
              </Link>
            </div>
          </div>

          <div className="grid md:grid-cols-4 gap-4 mb-8">
            <Card>
              <CardContent className="pt-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sv-text-secondary text-sm mb-1">Total Expenses</p>
                    <p className="text-2xl font-bold">₹{(stats.totalExpenses / 100).toFixed(2)}</p>
                  </div>
                  <TrendingUp className="text-sv-lime" size={24} />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sv-text-secondary text-sm mb-1">You Owe</p>
                    <p className="text-2xl font-bold text-sv-error">₹{(stats.amountOwed / 100).toFixed(2)}</p>
                  </div>
                  <ArrowDownLeft className="text-sv-error" size={24} />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sv-text-secondary text-sm mb-1">You're Owed</p>
                    <p className="text-2xl font-bold text-sv-success">₹{(stats.amountReceivable / 100).toFixed(2)}</p>
                  </div>
                  <ArrowUpRight className="text-sv-success" size={24} />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sv-text-secondary text-sm mb-1">Active Groups</p>
                    <p className="text-2xl font-bold">{stats.activeGroups}</p>
                  </div>
                  <Users className="text-sv-violet" size={24} />
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Getting Started</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <p className="text-sv-text-secondary">Create your first expense group to start splitting costs with friends.</p>
                <div className="flex gap-3">
                  <Link href="/groups/new">
                    <Button size="sm">Create Group</Button>
                  </Link>
                  <Link href="/arena">
                    <Button variant="outline" size="sm">Explore Cyber Arena</Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  );
}
