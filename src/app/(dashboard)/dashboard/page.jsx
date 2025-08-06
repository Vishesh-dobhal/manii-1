'use client';

import React, { useState, useEffect, Suspense } from 'react';

// Simple fetcher for SWR-like data fetching
const fetcher = (url) => fetch(url).then((res) => res.json());

function SubscriptionSkeleton() {
  return (
    <div className="mb-8 h-[140px] bg-white rounded-lg shadow p-6">
      <div className="mb-4">
        <h2 className="text-lg font-semibold">Team Subscription</h2>
      </div>
    </div>
  );
}

function ManageSubscription() {
  const [teamData, setTeamData] = useState(null);

  useEffect(() => {
    fetcher('/api/team').then(setTeamData);
  }, []);

  return (
    <div className="mb-8 bg-white rounded-lg shadow p-6">
      <div className="mb-4">
        <h2 className="text-lg font-semibold">Team Subscription</h2>
      </div>
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
          <div className="mb-4 sm:mb-0">
            <p className="font-medium">
              Current Plan: {teamData && teamData.planName ? teamData.planName : 'Free'}
            </p>
            <p className="text-sm text-gray-500">
              {teamData && teamData.subscriptionStatus === 'active'
                ? 'Billed monthly'
                : teamData && teamData.subscriptionStatus === 'trialing'
                ? 'Trial period'
                : 'No active subscription'}
            </p>
          </div>
          <form action="/api/customer-portal" method="POST">
            <button
              type="submit"
              className="px-4 py-2 border border-gray-300 rounded-md bg-white hover:bg-gray-100 text-sm font-medium"
            >
              Manage Subscription
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

function TeamMembersSkeleton() {
  return (
    <div className="mb-8 h-[140px] bg-white rounded-lg shadow p-6">
      <div className="mb-4">
        <h2 className="text-lg font-semibold">Team Members</h2>
      </div>
      <div className="animate-pulse space-y-4 mt-1">
        <div className="flex items-center space-x-4">
          <div className="w-8 h-8 rounded-full bg-gray-200"></div>
          <div className="space-y-2">
            <div className="h-4 w-32 bg-gray-200 rounded"></div>
            <div className="h-3 w-14 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TeamMembers() {
  const [teamData, setTeamData] = useState(null);
  const [removeState, setRemoveState] = useState({ error: null });
  const [isRemovePending, setIsRemovePending] = useState(false);

  useEffect(() => {
    fetcher('/api/team').then(setTeamData);
  }, []);

  function getUserDisplayName(user) {
    return user.name || user.email || 'Unknown User';
  }

  async function handleRemove(e, memberId) {
    e.preventDefault();
    setIsRemovePending(true);
    setRemoveState({ error: null });
    try {
      const res = await fetch('/api/remove-team-member', {
        method: 'POST',
        body: JSON.stringify({ memberId }),
        headers: { 'Content-Type': 'application/json' },
      });
      const data = await res.json();
      if (data.error) {
        setRemoveState({ error: data.error });
      } else {
        // Refresh team data
        fetcher('/api/team').then(setTeamData);
      }
    } catch (err) {
      setRemoveState({ error: 'Failed to remove member.' });
    }
    setIsRemovePending(false);
  }

  if (!teamData || !teamData.teamMembers || !teamData.teamMembers.length) {
    return (
      <div className="mb-8 bg-white rounded-lg shadow p-6">
        <div className="mb-4">
          <h2 className="text-lg font-semibold">Team Members</h2>
        </div>
        <p className="text-gray-500">No team members yet.</p>
      </div>
    );
  }

  return (
    <div className="mb-8 bg-white rounded-lg shadow p-6">
      <div className="mb-4">
        <h2 className="text-lg font-semibold">Team Members</h2>
      </div>
      <ul className="space-y-4">
        {teamData.teamMembers.map((member, index) => (
          <li key={member.id} className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-sm font-bold uppercase">
                {getUserDisplayName(member.user)
                  .split(' ')
                  .map((n) => n[0])
                  .join('')}
              </div>
              <div>
                <p className="font-medium">
                  {getUserDisplayName(member.user)}
                </p>
                <p className="text-sm text-gray-500 capitalize">
                  {member.role}
                </p>
              </div>
            </div>
            {index > 1 ? (
              <form onSubmit={(e) => handleRemove(e, member.id)}>
                <input type="hidden" name="memberId" value={member.id} />
                <button
                  type="submit"
                  className="px-3 py-1 border border-gray-300 rounded-md bg-white hover:bg-gray-100 text-sm"
                  disabled={isRemovePending}
                >
                  {isRemovePending ? 'Removing...' : 'Remove'}
                </button>
              </form>
            ) : null}
          </li>
        ))}
      </ul>
      {removeState && removeState.error && (
        <p className="text-red-500 mt-4">{removeState.error}</p>
      )}
    </div>
  );
}

function InviteTeamMemberSkeleton() {
  return (
    <div className="h-[260px] bg-white rounded-lg shadow p-6">
      <div className="mb-4">
        <h2 className="text-lg font-semibold">Invite Team Member</h2>
      </div>
    </div>
  );
}

function InviteTeamMember() {
  const [user, setUser] = useState(null);
  const [inviteState, setInviteState] = useState({ error: null, success: null });
  const [isInvitePending, setIsInvitePending] = useState(false);
  const [form, setForm] = useState({ email: '', role: 'member' });

  useEffect(() => {
    fetcher('/api/user').then(setUser);
  }, []);

  const isOwner = user && user.role === 'owner';

  async function handleInvite(e) {
    e.preventDefault();
    setIsInvitePending(true);
    setInviteState({ error: null, success: null });
    try {
      const res = await fetch('/api/invite-team-member', {
        method: 'POST',
        body: JSON.stringify(form),
        headers: { 'Content-Type': 'application/json' },
      });
      const data = await res.json();
      if (data.error) {
        setInviteState({ error: data.error, success: null });
      } else {
        setInviteState({ error: null, success: 'Invitation sent!' });
        setForm({ email: '', role: 'member' });
      }
    } catch (err) {
      setInviteState({ error: 'Failed to invite member.', success: null });
    }
    setIsInvitePending(false);
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="mb-4">
        <h2 className="text-lg font-semibold">Invite Team Member</h2>
      </div>
      <form onSubmit={handleInvite} className="space-y-4">
        <div>
          <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter email"
            required
            disabled={!isOwner}
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-black-500 focus:border-black-500 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
          <div className="flex space-x-4">
            <label className="flex items-center space-x-2 mt-2">
              <input
                type="radio"
                name="role"
                value="member"
                checked={form.role === 'member'}
                onChange={() => setForm({ ...form, role: 'member' })}
                disabled={!isOwner}
                className="accent-black-500"
              />
              <span>Member</span>
            </label>
            <label className="flex items-center space-x-2 mt-2">
              <input
                type="radio"
                name="role"
                value="owner"
                checked={form.role === 'owner'}
                onChange={() => setForm({ ...form, role: 'owner' })}
                disabled={!isOwner}
                className="accent-black-500"
              />
              <span>Owner</span>
            </label>
          </div>
        </div>
        {inviteState && inviteState.error && (
          <p className="text-red-500">{inviteState.error}</p>
        )}
        {inviteState && inviteState.success && (
          <p className="text-green-500">{inviteState.success}</p>
        )}
        <button
          type="submit"
          className="bg-black-500 hover:bg-black-600 text-white px-4 py-2 rounded-md flex items-center"
          disabled={isInvitePending || !isOwner}
        >
          {isInvitePending ? (
            <>
              <svg className="mr-2 h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v8z"
                ></path>
              </svg>
              Inviting...
            </>
          ) : (
            <>
              <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 8v8M8 12h8" />
              </svg>
              Invite Member
            </>
          )}
        </button>
      </form>
      {!isOwner && (
        <div className="mt-4 border-t pt-4">
          <p className="text-sm text-gray-500">
            You must be a team owner to invite new members.
          </p>
        </div>
      )}
    </div>
  );
}

export default function SettingsPage() {
  return (
    <section className="flex-1 p-4 lg:p-8">
      <h1 className="text-lg lg:text-2xl font-medium mb-6">Team Settings</h1>
      <Suspense fallback={<SubscriptionSkeleton />}>
        <ManageSubscription />
      </Suspense>
      <Suspense fallback={<TeamMembersSkeleton />}>
        <TeamMembers />
      </Suspense>
      <Suspense fallback={<InviteTeamMemberSkeleton />}>
        <InviteTeamMember />
      </Suspense>
    </section>
  );
}
