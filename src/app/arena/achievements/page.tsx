'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/layout/navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui';
import { Award, Lock } from 'lucide-react';

interface Achievement {
  slug: string;
  title: string;
  description: string;
  unlocked: boolean;
  unlockedAt?: string;
}

const SAMPLE_ACHIEVEMENTS: Achievement[] = [
  {
    slug: 'first-blood',
    title: 'First Blood',
    description: 'Complete your first research scenario',
    unlocked: true,
    unlockedAt: '2024-01-15',
  },
  {
    slug: 'identity-detective',
    title: 'Identity Detective',
    description: 'Complete all authentication challenges',
    unlocked: false,
  },
  {
    slug: 'api-whisperer',
    title: 'API Whisperer',
    description: 'Complete all API security challenges',
    unlocked: false,
  },
  {
    slug: 'logic-breaker',
    title: 'Logic Breaker',
    description: 'Complete all business logic challenges',
    unlocked: false,
  },
  {
    slug: 'patch-master',
    title: 'Patch Master',
    description: 'Earn 2000 Defense XP',
    unlocked: false,
  },
  {
    slug: 'double-agent',
    title: 'Double Agent',
    description: 'Complete both research and defense for a challenge',
    unlocked: false,
  },
  {
    slug: 'clean-sweep',
    title: 'Clean Sweep',
    description: 'Complete all initial challenges',
    unlocked: false,
  },
  {
    slug: 'arena-legend',
    title: 'Arena Legend',
    description: 'Reach the highest initial progression level',
    unlocked: false,
  },
];

export default function Achievements() {
  const router = useRouter();
  const [achievements, setAchievements] = useState<Achievement[]>(SAMPLE_ACHIEVEMENTS);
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
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Achievements</h1>
            <p className="text-sv-text-secondary">
              Unlocked {achievements.filter(a => a.unlocked).length} of {achievements.length}
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-4">
            {achievements.map(achievement => (
              <Card
                key={achievement.slug}
                className={`${!achievement.unlocked ? 'opacity-50' : ''} ${achievement.unlocked ? 'border-sv-lime' : ''}`}
              >
                <CardContent className="pt-6 text-center">
                  <div className="mb-4">
                    {achievement.unlocked ? (
                      <Award className="mx-auto text-sv-lime" size={40} />
                    ) : (
                      <Lock className="mx-auto text-sv-text-secondary" size={40} />
                    )}
                  </div>
                  <h3 className="font-semibold mb-2">{achievement.title}</h3>
                  <p className="text-sm text-sv-text-secondary mb-3">{achievement.description}</p>
                  {achievement.unlocked && achievement.unlockedAt && (
                    <p className="text-xs text-sv-lime">Unlocked {achievement.unlockedAt}</p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
