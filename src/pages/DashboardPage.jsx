import React from 'react';
import DashboardLayout from '../components/DashboardLayout';
import RepoList from '../features/repo/RepoList';
import ActivityStats from '../features/dashboard/ActivityStats';

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <ActivityStats />
        <RepoList />
      </div>
    </DashboardLayout>
  );
}
