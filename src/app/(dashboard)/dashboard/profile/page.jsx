'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Loader2 } from 'lucide-react';
import useSWR from 'swr';
import { Suspense } from 'react';

const fetcher = (url) => fetch(url).then((res) => res.json());

function AccountForm({
  state,
  nameValue = '',
  emailValue = '',
  onChange
}) {
  return (
    <>
      <div>
        <Label htmlFor="name" className="mb-2">
          Name
        </Label>
        <Input
          id="name"
          name="name"
          placeholder="Enter your name"
          value={state.name}
          onChange={onChange}
          required
        />
      </div>
      <div>
        <Label htmlFor="email" className="mb-2">
          Email
        </Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="Enter your email"
          value={state.email}
          onChange={onChange}
          required
        />
      </div>
    </>
  );
}

function AccountFormWithData({ state, onChange }) {
  const { data: user } = useSWR('/api/user', fetcher);
  // If user data is loaded and state is still empty, initialize state
  // This logic is handled in the parent for simplicity
  return (
    <AccountForm
      state={state}
      nameValue={user && user.name ? user.name : ''}
      emailValue={user && user.email ? user.email : ''}
      onChange={onChange}
    />
  );
}

export default function GeneralPage() {
  const { data: user, isLoading } = useSWR('/api/user', fetcher);

  // Initialize form state with user data when loaded
  const [formState, setFormState] = useState({
    name: '',
    email: ''
  });
  const [isPending, setIsPending] = useState(false);
  const [status, setStatus] = useState({ error: null, success: null });

  // Populate form state when user data loads
  useEffect(() => {
    if (user && !formState.name && !formState.email) {
      setFormState({
        name: user.name || '',
        email: user.email || ''
      });
    }
  }, [user]);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormState((prev) => ({
      ...prev,
      [name]: value
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setIsPending(true);
    setStatus({ error: null, success: null });

    // Simulate a save with a timeout
    setTimeout(() => {
      // For demo, just show success if both fields are filled
      if (formState.name && formState.email) {
        setStatus({ error: null, success: 'Account updated successfully!' });
      } else {
        setStatus({ error: 'Please fill in all fields.', success: null });
      }
      setIsPending(false);
    }, 1000);
  }

  return (
    <section className="flex-1 p-4 lg:p-8">
      <h1 className="text-lg lg:text-2xl font-medium text-gray-900 mb-6">
        General Settings
      </h1>

      <Card>
        <CardHeader>
          <CardTitle>Account Information</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <Suspense fallback={<AccountForm state={formState} onChange={handleChange} />}>
              <AccountFormWithData state={formState} onChange={handleChange} />
            </Suspense>
            {status.error && (
              <p className="text-red-500 text-sm">{status.error}</p>
            )}
            {status.success && (
              <p className="text-green-500 text-sm">{status.success}</p>
            )}
            <Button
              type="submit"
              className="bg-orange-500 hover:bg-orange-600 text-white"
              disabled={isPending}
            >
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                'Save Changes'
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </section>
  );
}