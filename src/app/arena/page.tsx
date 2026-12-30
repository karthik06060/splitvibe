'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Navbar } from '@/components/layout/navbar';
import { Card, CardContent, CardHeader, CardTitle, Button } from '@/components/ui';
import { Award, Zap, TrendingUp } from 'lucide-react';

interface ResearcherStats {
  researchXp: number;
  defenseXp: number;
  currentLevel: number;
  challengesCompleted: number;
}

export default function Arena() {
  const router = useRouter();
  const [stats, setStats] = useState<ResearcherStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userId = localStorage.getItem('userId');
    if (!userId) {
      router.push('/login');
      return;
    }

    setStats({
      researchXp: 0,
      defenseXp: 0,
      currentLevel: 1,
      challengesCompleted: 0,
    });
    setLoading(false);
  }, [router]);

  if (loading || !stats) {
    return <div className="bg-sv-dark min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <>
      <Navbar />
      <main className="bg-sv-dark min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Cyber Arena</h1>
            <p className="text-sv-text-secondary">Think like a hacker. Build like a defender.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-4 mb-8">
            <Card>
              <CardContent className="pt-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sv-text-secondary text-sm mb-1">Research XP</p>
                    <p className="text-2xl font-bold">{stats.researchXp}</p>
                  </div>
                  <Zap className="text-sv-lime" size={24} />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sv-text-secondary text-sm mb-1">Defense XP</p>
                    <p className="text-2xl font-bold">{stats.defenseXp}</p>
                  </div>
                  <Award className="text-sv-violet" size={24} />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sv-text-secondary text-sm mb-1">Level</p>
                    <p className="text-2xl font-bold">{stats.currentLevel}</p>
                  </div>
                  <TrendingUp className="text-sv-lime" size={24} />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sv-text-secondary text-sm mb-1">Challenges</p>
                    <p className="text-2xl font-bold">{stats.challengesCompleted}/12</p>
                  </div>
                  <Award className="text-sv-violet" size={24} />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <Link href="/arena/challenges">
              <Button className="w-full h-12 text-lg">View Challenges</Button>
            </Link>
            <Link href="/arena/scoreboard">
              <Button variant="outline" className="w-full h-12 text-lg">Scoreboard</Button>
            </Link>
            <Link href="/arena/achievements">
              <Button variant="outline" className="w-full h-12 text-lg">Achievements</Button>
            </Link>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Welcome to Cyber Arena</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-sv-text-secondary">
                  Complete security challenges to earn Research XP and Defense XP. Progress through levels, unlock achievements, and compete on leaderboards.
                </p>
                <div className="bg-sv-elevated rounded p-4">
                  <p className="font-semibold mb-2">Featured Challenges:</p>
                  <ul className="space-y-2 text-sm text-sv-text-secondary">
                    <li>• Identity Crisis - Learn authentication security</li>
                    <li>• Not Your Wallet - Understand access control</li>
                    <li>• Trust Issues - Master session security</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  );
}
