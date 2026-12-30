import { Navbar } from '@/components/layout/navbar';

export default function Privacy() {
  return (
    <>
      <Navbar />
      <main className="bg-sv-dark min-h-screen py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>

          <div className="prose prose-invert max-w-none space-y-6 text-sv-text-secondary">
            <section>
              <h2 className="text-2xl font-bold text-sv-text mb-4">Data Collection</h2>
              <p>
                SplitVibe collects the following information:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>Account information: email, pseudonym, password (hashed)</li>
                <li>Profile data: avatar, bio, social links (optional)</li>
                <li>Expense data: titles, amounts, categories, dates</li>
                <li>Challenge data: attempts, completions, XP earned</li>
                <li>Technical data: IP address, browser type (via logs)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-sv-text mb-4">Data Usage</h2>
              <p>We use your data to:</p>
              <ul className="list-disc list-inside space-y-2">
                <li>Provide expense management functionality</li>
                <li>Calculate balances and settle groups</li>
                <li>Track your security learning progress</li>
                <li>Display your rank on leaderboards</li>
                <li>Prevent fraud and abuse</li>
                <li>Improve our service</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-sv-text mb-4">Data Protection</h2>
              <p>
                Your data is protected by:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>HTTPS encryption in transit</li>
                <li>Database encryption at rest</li>
                <li>Secure password hashing (bcryptjs)</li>
                <li>Server-side authorization checks</li>
                <li>Regular security audits</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-sv-text mb-4">Data Sharing</h2>
              <p>
                We do NOT share your data:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>We never sell user data</li>
                <li>We never share with third parties</li>
                <li>Group members see only their group's data</li>
                <li>Leaderboards show only pseudonyms (never real names or emails)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-sv-text mb-4">Your Rights</h2>
              <p>You have the right to:</p>
              <ul className="list-disc list-inside space-y-2">
                <li>Access your personal data</li>
                <li>Request data deletion</li>
                <li>Update your account information</li>
                <li>Opt out of leaderboards (privacy setting)</li>
                <li>Export your data</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-sv-text mb-4">Cookies</h2>
              <p>
                We use minimal cookies:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>Session token (required for login)</li>
                <li>No tracking cookies</li>
                <li>No third-party analytics</li>
                <li>Users can clear cookies anytime</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-sv-text mb-4">Contact</h2>
              <p>
                For privacy questions: privacy@splitvibe.local
              </p>
            </section>

            <section className="text-sm border-t border-sv-elevated pt-6 mt-6">
              <p>Last updated: December 30, 2024</p>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
