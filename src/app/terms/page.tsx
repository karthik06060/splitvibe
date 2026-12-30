import { Navbar } from '@/components/layout/navbar';

export default function Terms() {
  return (
    <>
      <Navbar />
      <main className="bg-sv-dark min-h-screen py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>

          <div className="prose prose-invert max-w-none space-y-6 text-sv-text-secondary">
            <section>
              <h2 className="text-2xl font-bold text-sv-text mb-4">Acceptance of Terms</h2>
              <p>
                By using SplitVibe, you agree to these Terms of Service and our Privacy Policy.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-sv-text mb-4">User Responsibilities</h2>
              <p>You agree to:</p>
              <ul className="list-disc list-inside space-y-2">
                <li>Provide accurate account information</li>
                <li>Keep your password confidential</li>
                <li>Use the service lawfully</li>
                <li>Not attempt unauthorized access</li>
                <li>Not disrupt service for others</li>
                <li>Report security vulnerabilities responsibly</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-sv-text mb-4">Acceptable Use</h2>
              <p>Prohibited activities:</p>
              <ul className="list-disc list-inside space-y-2">
                <li>Hacking or unauthorized access</li>
                <li>Automated scanning or fuzzing</li>
                <li>Denial of service attacks</li>
                <li>Accessing other users' data</li>
                <li>Harvesting or scraping data</li>
                <li>Transmitting malware</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-sv-text mb-4">Cyber Arena</h2>
              <p>
                Cyber Arena challenges are intentionally vulnerable for educational purposes only.
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>Challenges use only synthetic data</li>
                <li>Challenges are isolated from production</li>
                <li>No cross-challenge access permitted</li>
                <li>Challenge attempts are logged and monitored</li>
                <li>Abuse may result in account suspension</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-sv-text mb-4">Settlements</h2>
              <p>
                SplitVibe records simulated settlements only. We do not:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>Process real payments</li>
                <li>Transfer actual money</li>
                <li>Integrate with banks or payment systems</li>
                <li>Charge fees or commission</li>
              </ul>
              <p className="mt-4">
                Settlements are recorded for group record-keeping only and have no legal or financial effect.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-sv-text mb-4">Disclaimers</h2>
              <p>
                SplitVibe is provided "as-is" without warranties. We disclaim:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>Warranties of merchantability or fitness</li>
                <li>Uptime guarantees</li>
                <li>Data loss liability</li>
                <li>Third-party integrations</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-sv-text mb-4">Limitation of Liability</h2>
              <p>
                SplitVibe is not responsible for indirect, incidental, or consequential damages. Our total liability is limited to the amount paid (if any).
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-sv-text mb-4">Account Termination</h2>
              <p>
                We may suspend or terminate accounts that:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>Violate these terms</li>
                <li>Engage in unauthorized access</li>
                <li>Abuse the service</li>
                <li>Disrupt other users</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-sv-text mb-4">Changes to Terms</h2>
              <p>
                We may update these terms. Continued use means acceptance of new terms. Major changes will be announced.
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
