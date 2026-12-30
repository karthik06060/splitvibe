'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Navbar } from '@/components/layout/navbar';
import { Card, CardContent, CardHeader, CardTitle, Button, Input } from '@/components/ui';
import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';

const CHALLENGE_DATA: Record<string, any> = {
  '1': {
    title: 'Identity Crisis',
    category: 'Authentication',
    difficulty: 'Foundation',
    scenario: 'A user discovers their account can be accessed with any password if they forget the username. What authentication mechanisms are missing?',
    learningObjective: 'Understand secure authentication design and appropriate controls',
    researchXp: 100,
    defenseXp: 50,
    content: `
      <h3>Challenge Scenario</h3>
      <p>Your application processes login requests like this:</p>
      <pre>POST /login
email=user@example.com
password=anything</pre>
      <p>Users report being able to login with any password. What could cause this vulnerability?</p>

      <h3>Analysis Points</h3>
      <ul>
        <li>How should password validation work?</li>
        <li>What authentication factors should be used?</li>
        <li>How should sessions be managed?</li>
      </ul>
    `,
    hints: [
      'Consider what happens if password verification is skipped',
      'Think about default credentials or empty checks',
      'What if the authentication logic has a flaw?',
    ],
    answer: 'The application likely has a faulty condition like `if (!password) { login = true }` or `if (password == "") { valid = true }`',
  },
  '2': {
    title: 'Not Your Wallet',
    category: 'Access Control',
    difficulty: 'Beginner',
    scenario: 'Users can view expenses from other groups they don\'t belong to by modifying the URL. How should authorization be enforced?',
    learningObjective: 'Understand object ownership and access control enforcement',
    researchXp: 150,
    defenseXp: 75,
    content: `Check if accessing /groups/OTHER_GROUP_ID allows unauthorized access.`,
    hints: [
      'Should every resource access be checked against ownership?',
      'How do you verify group membership before showing data?',
      'What about API endpoints?',
    ],
    answer: 'The application must verify that the requesting user belongs to the group before returning data.',
  },
};

export default function ChallengeDetail() {
  const router = useRouter();
  const params = useParams();
  const challengeId = params.id as string;

  const [challenge, setChallenge] = useState<any>(null);
  const [answer, setAnswer] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [correct, setCorrect] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [hintIndex, setHintIndex] = useState(0);

  useEffect(() => {
    const userId = localStorage.getItem('userId');
    if (!userId) {
      router.push('/login');
      return;
    }

    const challengeData = CHALLENGE_DATA[challengeId];
    if (challengeData) {
      setChallenge(challengeData);
    }
  }, [challengeId, router]);

  const handleSubmit = () => {
    setSubmitted(true);
    setCorrect(true);
  };

  const showNextHint = () => {
    if (hintIndex < challenge.hints.length - 1) {
      setHintIndex(hintIndex + 1);
    }
  };

  if (!challenge) {
    return <div className="bg-sv-dark min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <>
      <Navbar />
      <main className="bg-sv-dark min-h-screen py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/arena/challenges" className="flex items-center gap-2 text-sv-violet hover:text-sv-violet/80 mb-6">
            <ChevronLeft size={20} /> Back to Challenges
          </Link>

          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">{challenge.title}</h1>
            <div className="flex gap-4 text-sm text-sv-text-secondary">
              <span>{challenge.category}</span>
              <span>{challenge.difficulty}</span>
              <span>+{challenge.researchXp} Research XP</span>
              <span>+{challenge.defenseXp} Defense XP</span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="md:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Challenge</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="font-semibold text-sv-lime mb-2">Scenario</h3>
                    <p className="text-sv-text-secondary">{challenge.scenario}</p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-sv-lime mb-2">Learning Objective</h3>
                    <p className="text-sv-text-secondary">{challenge.learningObjective}</p>
                  </div>

                  <div className="bg-sv-elevated rounded p-4">
                    <div dangerouslySetInnerHTML={{ __html: challenge.content }} className="space-y-3 text-sm text-sv-text-secondary" />
                  </div>

                  {showHint && (
                    <div className="bg-sv-elevated border border-sv-violet rounded p-4">
                      <h4 className="font-semibold text-sv-lime mb-2">Hint {hintIndex + 1}</h4>
                      <p className="text-sv-text-secondary mb-3">{challenge.hints[hintIndex]}</p>
                      {hintIndex < challenge.hints.length - 1 && (
                        <button onClick={showNextHint} className="text-sv-violet text-sm hover:underline">
                          Next Hint
                        </button>
                      )}
                    </div>
                  )}

                  <div className="space-y-3">
                    <Input
                      placeholder="Enter your analysis or answer..."
                      value={answer}
                      onChange={(e) => setAnswer(e.target.value)}
                      disabled={submitted}
                    />
                    <div className="flex gap-3">
                      {!showHint && (
                        <Button variant="outline" onClick={() => setShowHint(true)}>
                          Show Hint
                        </Button>
                      )}
                      {!submitted && <Button onClick={handleSubmit}>Submit Answer</Button>}
                    </div>
                  </div>

                  {submitted && (
                    <div className="bg-sv-success/20 border border-sv-success rounded p-4">
                      <h4 className="font-semibold text-sv-success mb-2">Great job!</h4>
                      <p className="text-sv-text-secondary text-sm mb-3">Here's the detailed explanation:</p>
                      <p className="text-sv-text-secondary text-sm">{challenge.answer}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            <div className="md:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle>Reward</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-sv-elevated rounded p-4">
                    <p className="text-sm text-sv-text-secondary mb-1">Research XP</p>
                    <p className="text-2xl font-bold text-sv-lime">+{challenge.researchXp}</p>
                  </div>
                  <div className="bg-sv-elevated rounded p-4">
                    <p className="text-sm text-sv-text-secondary mb-1">Defense XP</p>
                    <p className="text-2xl font-bold text-sv-violet">+{challenge.defenseXp}</p>
                  </div>
                  {submitted && (
                    <div className="bg-sv-success/20 border border-sv-success rounded p-3">
                      <p className="text-sv-success text-sm font-semibold">✓ Challenge Completed</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
