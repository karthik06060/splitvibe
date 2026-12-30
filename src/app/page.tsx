import Link from 'next/link';
import { Navbar } from '@/components/layout/navbar';
import { Button } from '@/components/ui';
import { ArrowRight, Zap, Users, TrendingUp, Award } from 'lucide-react';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="bg-sv-dark min-h-screen">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <div className="mb-6">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 gradient-text">
              Split expenses. Not friendships.
            </h1>
            <p className="text-xl text-sv-text-secondary mb-8 max-w-2xl mx-auto">
              SplitVibe combines seamless expense management with an interactive cybersecurity learning platform. Perfect for friend groups, roommates, and security researchers.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link href="/register">
              <Button size="lg">
                Get Started <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
            <Link href="/arena">
              <Button variant="outline" size="lg">
                Enter Cyber Arena
              </Button>
            </Link>
          </div>
        </section>

        {/* SplitVibe Features */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-sv-elevated">
          <h2 className="text-3xl font-bold mb-12 text-center">SplitVibe Expense Manager</h2>
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-sv-surface border border-sv-elevated rounded-lg p-8">
              <Users className="text-sv-lime mb-4" size={32} />
              <h3 className="text-xl font-semibold mb-2">Group Management</h3>
              <p className="text-sv-text-secondary">Create expense groups for friends, roommates, trips, and events. Invite members and manage group finances collaboratively.</p>
            </div>
            <div className="bg-sv-surface border border-sv-elevated rounded-lg p-8">
              <TrendingUp className="text-sv-violet mb-4" size={32} />
              <h3 className="text-xl font-semibold mb-2">Smart Splitting</h3>
              <p className="text-sv-text-secondary">Equal, percentage, and custom splits. Automatic balance calculations. Accurate to the paise with no floating-point errors.</p>
            </div>
            <div className="bg-sv-surface border border-sv-elevated rounded-lg p-8">
              <Zap className="text-sv-lime mb-4" size={32} />
              <h3 className="text-xl font-semibold mb-2">Real-time Tracking</h3>
              <p className="text-sv-text-secondary">Instant balance updates. See who owes whom. Category-based expense analysis and monthly trends.</p>
            </div>
            <div className="bg-sv-surface border border-sv-elevated rounded-lg p-8">
              <Award className="text-sv-violet mb-4" size={32} />
              <h3 className="text-xl font-semibold mb-2">Settlements</h3>
              <p className="text-sv-text-secondary">Record simulated settlements. Prevent duplicate payments. Maintain complete transaction history for every group.</p>
            </div>
          </div>
        </section>

        {/* Cyber Arena Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-sv-elevated">
          <h2 className="text-3xl font-bold mb-4 text-center">Cyber Arena - Security Learning</h2>
          <p className="text-center text-sv-text-secondary mb-12 max-w-2xl mx-auto">
            Think like a hacker. Build like a defender. Engage with 12+ interactive cybersecurity challenges covering authentication, API security, business logic, and more.
          </p>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { title: 'Identity Crisis', desc: 'Authentication weaknesses' },
              { title: 'Not Your Wallet', desc: 'Access control flaws' },
              { title: 'Trust Issues', desc: 'Session security' },
              { title: 'API Afterparty', desc: 'API authorization' },
              { title: 'Math Ain\'t Mathing', desc: 'Business logic bugs' },
              { title: 'Oversharing Era', desc: 'Data exposure' },
            ].map((challenge) => (
              <div key={challenge.title} className="bg-sv-elevated border border-sv-surface rounded-lg p-6">
                <h4 className="font-semibold text-sv-lime mb-2">{challenge.title}</h4>
                <p className="text-sm text-sv-text-secondary">{challenge.desc}</p>
              </div>
            ))}
          </div>
          <div className="bg-sv-elevated border border-sv-surface rounded-lg p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Dual XP Progression</h3>
            <p className="text-sv-text-secondary mb-6">Earn Research XP for security analysis. Earn Defense XP for remediation. Unlock achievements and climb the leaderboards.</p>
            <Link href="/arena">
              <Button>Explore Challenges</Button>
            </Link>
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-sv-elevated">
          <div className="bg-gradient-violet/10 border border-sv-violet/20 rounded-lg p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to split expenses and build security skills?</h2>
            <p className="text-sv-text-secondary mb-8 max-w-xl mx-auto">Join thousands of students and professionals using SplitVibe for expense management and cybersecurity learning.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register">
                <Button size="lg">Create Account</Button>
              </Link>
              <Link href="/testing-scope">
                <Button variant="outline" size="lg">View Testing Scope</Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-sv-surface border-t border-sv-elevated mt-20 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-4 gap-8 mb-8">
              <div>
                <h3 className="font-bold mb-4">SplitVibe</h3>
                <p className="text-sm text-sv-text-secondary">Split expenses. Not friendships.</p>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Product</h4>
                <ul className="space-y-2 text-sm text-sv-text-secondary">
                  <li><Link href="/dashboard">Dashboard</Link></li>
                  <li><Link href="/arena">Cyber Arena</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Resources</h4>
                <ul className="space-y-2 text-sm text-sv-text-secondary">
                  <li><Link href="/testing-scope">Testing Scope</Link></li>
                  <li><Link href="/privacy">Privacy Policy</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Security</h4>
                <ul className="space-y-2 text-sm text-sv-text-secondary">
                  <li><Link href="/terms">Terms of Service</Link></li>
                </ul>
              </div>
            </div>
            <div className="border-t border-sv-elevated pt-8 text-center text-sm text-sv-text-secondary">
              <p>&copy; 2024 SplitVibe. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
