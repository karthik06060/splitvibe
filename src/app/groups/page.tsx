'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Navbar } from '@/components/layout/navbar';
import { Card, CardContent, CardHeader, CardTitle, Button } from '@/components/ui';
import { Users } from 'lucide-react';

interface Group {
  id: string;
  name: string;
  category: string;
  memberCount: number;
  totalExpenses: number;
}

export default function Groups() {
  const router = useRouter();
  const [groups, setGroups] = useState<Group[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userId = localStorage.getItem('userId');
    if (!userId) {
      router.push('/login');
      return;
    }
    setLoading(false);
  }, [router]);

  if (loading) {
    return <div className="bg-sv-dark min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <>
      <Navbar />
      <main className="bg-sv-dark min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold">Your Groups</h1>
            <Link href="/groups/new">
              <Button>+ Create Group</Button>
            </Link>
          </div>

          {groups.length === 0 ? (
            <Card>
              <CardContent className="pt-12 text-center pb-12">
                <Users size={48} className="mx-auto mb-4 text-sv-text-secondary" />
                <p className="text-sv-text-secondary mb-6">No groups yet. Create your first group to start sharing expenses.</p>
                <Link href="/groups/new">
                  <Button>Create Your First Group</Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {groups.map(group => (
                <Link key={group.id} href={`/groups/${group.id}`}>
                  <Card className="cursor-pointer hover:border-sv-violet transition-all">
                    <CardContent className="pt-6">
                      <h3 className="text-xl font-semibold mb-2">{group.name}</h3>
                      <p className="text-sm text-sv-text-secondary mb-4">{group.category}</p>
                      <div className="flex justify-between text-sm">
                        <span>{group.memberCount} members</span>
                        <span>₹{(group.totalExpenses / 100).toFixed(2)}</span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}
