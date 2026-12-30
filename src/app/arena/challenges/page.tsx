'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Navbar } from '@/components/layout/navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui';
import { Lock, AlertCircle } from 'lucide-react';

interface Challenge {
  id: string;
  title: string;
  category: string;
  difficulty: string;
  researchXp: number;
  defenseXp: number;
  completed: boolean;
}

const SAMPLE_CHALLENGES: Challenge[] = [
  {
    id: '1',
    title: 'Identity Crisis',
    category: 'Authentication',
    difficulty: 'Foundation',
    researchXp: 100,
    defenseXp: 50,
    completed: false,
  },
  {
    id: '2',
    title: 'Not Your Wallet',
    category: 'Access Control',
    difficulty: 'Beginner',
    researchXp: 150,
    defenseXp: 75,
    completed: false,
  },
  {
    id: '3',
    title: 'Trust Issues',
    category: 'Session Security',
    difficulty: 'Beginner',
    researchXp: 150,
    defenseXp: 75,
    completed: false,
  },
  {
    id: '4',
    title: 'API Afterparty',
    category: 'API Security',
    difficulty: 'Intermediate',
    researchXp: 250,
    defenseXp: 125,
    completed: false,
  },
  {
    id: '5',
    title: 'Math Ain\'t Mathing',
    category: 'Business Logic',
    difficulty: 'Intermediate',
    researchXp: 250,
    defenseXp: 125,
    completed: false,
  },
  {
    id: '6',
    title: 'Oversharing Era',
    category: 'Data Exposure',
    difficulty: 'Foundation',
    researchXp: 100,
    defenseXp: 50,
    completed: false,
  },
];

const DIFFICULTY_COLORS = {
  'Foundation': 'text-sv-lime',
  'Beginner': 'text-sv-text',
  'Intermediate': 'text-sv-violet',
  'Advanced': 'text-sv-error',
  'Expert': 'text-sv-warning',
};

export default function Challenges() {
  const router = useRouter();
  const [challenges, setChallenges] = useState<Challenge[]>(SAMPLE_CHALLENGES);
  const [loading, setLoading] = useState(true);
  const [selectedDifficulty, setSelectedDifficulty] = useState('');

  useEffect(() => {
    const userId = localStorage.getItem('userId');
    if (!userId) {
      router.push('/login');
      return;
    }
    setLoading(false);
  }, [router]);

  const filteredChallenges = selectedDifficulty
    ? challenges.filter(c => c.difficulty === selectedDifficulty)
    : challenges;

  if (loading) {
    return <div className="bg-sv-dark min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <>
      <Navbar />
      <main className="bg-sv-dark min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Challenges</h1>
            <p className="text-sv-text-secondary">Complete security challenges to earn XP and unlock achievements.</p>
          </div>

          <div className="flex gap-2 mb-8">
            <button
              onClick={() => setSelectedDifficulty('')}
              className={`px-4 py-2 rounded ${!selectedDifficulty ? 'bg-sv-violet text-sv-text' : 'bg-sv-surface text-sv-text-secondary'}`}
            >
              All
            </button>
            {['Foundation', 'Beginner', 'Intermediate', 'Advanced', 'Expert'].map(d => (
              <button
                key={d}
                onClick={() => setSelectedDifficulty(d)}
                className={`px-4 py-2 rounded ${selectedDifficulty === d ? 'bg-sv-violet text-sv-text' : 'bg-sv-surface text-sv-text-secondary'}`}
              >
                {d}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {filteredChallenges.map(challenge => (
              <Link key={challenge.id} href={`/arena/challenges/${challenge.id}`}>
                <Card className="cursor-pointer hover:border-sv-violet transition-all">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
                          {challenge.completed && <Lock size={16} className="text-sv-lime" />}
                          {challenge.title}
                        </h3>
                        <p className="text-sm text-sv-text-secondary mb-2">{challenge.category}</p>
                        <div className="flex gap-4 text-sm">
                          <span className={DIFFICULTY_COLORS[challenge.difficulty as keyof typeof DIFFICULTY_COLORS]}>
                            {challenge.difficulty}
                          </span>
                          <span className="text-sv-lime">+{challenge.researchXp} Research XP</span>
                          <span className="text-sv-violet">+{challenge.defenseXp} Defense XP</span>
                        </div>
                      </div>
                      <div className="text-right">
                        {challenge.completed ? (
                          <span className="text-sv-success text-sm font-semibold">✓ Completed</span>
                        ) : (
                          <AlertCircle className="text-sv-text-secondary" size={20} />
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
