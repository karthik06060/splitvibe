'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/layout/navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui';

interface Researcher {
  rank: number;
  pseudonym: string;
  level: number;
  researchXp: number;
  defenseXp: number;
  challengesCompleted: number;
}

const SAMPLE_SCOREBOARD: Researcher[] = [
  {
    rank: 1,
    pseudonym: 'SilentFox42',
    level: 5,
    researchXp: 2500,
    defenseXp: 1200,
    challengesCompleted: 8,
  },
  {
    rank: 2,
    pseudonym: 'SharpHawk88',
    level: 4,
    researchXp: 1800,
    defenseXp: 950,
    challengesCompleted: 6,
  },
  {
    rank: 3,
    pseudonym: 'SwiftTiger12',
    level: 3,
    researchXp: 1200,
    defenseXp: 650,
    challengesCompleted: 4,
  },
];

export default function Scoreboard() {
  const router = useRouter();
  const [scoreboard, setScoreboard] = useState<Researcher[]>(SAMPLE_SCOREBOARD);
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
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Scoreboard</h1>
            <p className="text-sv-text-secondary">Top researchers in Cyber Arena</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>All-Time Rankings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {scoreboard.map(researcher => (
                  <div key={researcher.rank} className="bg-sv-elevated rounded-lg p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="text-2xl font-bold text-sv-lime w-8">{researcher.rank}</div>
                      <div className="flex-1">
                        <h4 className="font-semibold">{researcher.pseudonym}</h4>
                        <p className="text-sm text-sv-text-secondary">Level {researcher.level}</p>
                      </div>
                    </div>
                    <div className="flex gap-6 text-sm text-right">
                      <div>
                        <p className="text-sv-lime">{researcher.researchXp} Research XP</p>
                      </div>
                      <div>
                        <p className="text-sv-violet">{researcher.defenseXp} Defense XP</p>
                      </div>
                      <div>
                        <p className="text-sv-text-secondary">{researcher.challengesCompleted}/12 Challenges</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  );
}
