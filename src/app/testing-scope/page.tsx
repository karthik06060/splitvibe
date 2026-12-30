import { Navbar } from '@/components/layout/navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui';

export default function TestingScope() {
  return (
    <>
      <Navbar />
      <main className="bg-sv-dark min-h-screen py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-8">Testing Scope & Acceptable Use</h1>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>SplitVibe - Authorized Testing</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold text-sv-lime mb-2">What You Can Test:</h3>
                <ul className="list-disc list-inside space-y-2 text-sv-text-secondary">
                  <li>Your own account functionality</li>
                  <li>Group creation and membership management</li>
                  <li>Expense creation, splitting, and calculations</li>
                  <li>Balance reconciliation and settlements</li>
                  <li>Profile and account settings</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-sv-lime mb-2">What You Cannot Do:</h3>
                <ul className="list-disc list-inside space-y-2 text-sv-text-secondary">
                  <li>Access other users' private account information</li>
                  <li>Modify data you don't own</li>
                  <li>Perform automated scanning or fuzzing</li>
                  <li>Conduct denial-of-service attacks</li>
                  <li>Disrupt service availability for other users</li>
                  <li>Exploit infrastructure beyond the application</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Cyber Arena - Educational Testing</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sv-text-secondary">
                The Cyber Arena is a controlled educational environment with carefully isolated challenge scenarios. All challenges use synthetic data and simulated environments.
              </p>
              <div>
                <h3 className="font-semibold text-sv-lime mb-2">Challenge Boundaries:</h3>
                <ul className="list-disc list-inside space-y-2 text-sv-text-secondary">
                  <li>Complete challenges within the designed interactive environment</li>
                  <li>Challenges are intentionally isolated from production systems</li>
                  <li>Challenge attempts are logged for security monitoring</li>
                  <li>Excessive or malicious attempts may result in account suspension</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Responsible Disclosure</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sv-text-secondary">
                If you discover a genuine security vulnerability outside the designed challenges:
              </p>
              <ol className="list-decimal list-inside space-y-2 text-sv-text-secondary">
                <li>Do not exploit the vulnerability beyond proof-of-concept</li>
                <li>Do not publicly disclose the vulnerability</li>
                <li>Contact the security team at security@splitvibe.local</li>
                <li>Provide detailed reproduction steps</li>
                <li>Allow reasonable time for remediation</li>
              </ol>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  );
}
