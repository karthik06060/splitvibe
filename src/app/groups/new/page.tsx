'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/layout/navbar';
import { Button, Input, Card, CardContent, CardHeader, CardTitle } from '@/components/ui';

const GROUP_CATEGORIES = ['Friends', 'Roommates', 'Trips', 'Food', 'Events', 'Household', 'Custom'];

export default function NewGroup() {
  const router = useRouter();
  const [formData, setFormData] = useState({ name: '', category: 'Friends', description: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (!formData.name) {
      setError('Group name is required');
      setLoading(false);
      return;
    }

    try {
      const userId = localStorage.getItem('userId');
      const res = await fetch('/api/groups', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          ownerId: userId,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Failed to create group');
      } else {
        router.push(`/groups/${data.groupId}`);
      }
    } catch (err) {
      setError('An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="bg-sv-dark min-h-screen py-12">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-8">Create New Group</h1>

          <Card>
            <CardHeader>
              <CardTitle>Group Details</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Group Name</label>
                  <Input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Roommates, Europe Trip, etc."
                    autoFocus
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Category</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full bg-sv-elevated border border-sv-elevated text-sv-text rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sv-violet"
                  >
                    {GROUP_CATEGORIES.map(cat => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Description (Optional)</label>
                  <input
                    type="text"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Add notes about this group..."
                    className="w-full bg-sv-elevated border border-sv-elevated text-sv-text placeholder:text-sv-text-secondary rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sv-violet"
                  />
                </div>

                {error && <div className="bg-sv-error/20 border border-sv-error text-sv-error px-3 py-2 rounded text-sm">{error}</div>}

                <div className="flex gap-3 pt-4">
                  <Button type="submit" isLoading={loading}>
                    Create Group
                  </Button>
                  <Button variant="outline" onClick={() => router.back()}>
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  );
}
