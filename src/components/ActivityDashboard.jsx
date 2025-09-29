import React from 'react';
import { FaGithub, FaRegCheckCircle, FaRegClock, FaExclamationCircle } from 'react-icons/fa';
import { useGetUserSubscriptionsQuery } from '../subscription/subscriptionApiSlice';
import { useGetAssignedIssuesQuery } from '../issues/issuesApiSlice';

function StatsCard({ icon: Icon, title, value, isLoading, error }) {
  return (
    <div className="bg-slate-900 rounded-lg p-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-400">{title}</p>
          {isLoading ? (
            <div className="h-8 w-16 bg-slate-800 animate-pulse rounded mt-1"></div>
          ) : error ? (
            <p className="text-red-400 mt-1">Error</p>
          ) : (
            <p className="text-2xl font-semibold text-slate-200 mt-1">{value}</p>
          )}
        </div>
        <Icon className="text-2xl text-slate-600" />
      </div>
    </div>
  );
}

function IssuesList({ issues, isLoading, error }) {
  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map(i => (
          <div key={i} className="bg-slate-800/50 rounded p-4 animate-pulse">
            <div className="h-4 bg-slate-700 rounded w-3/4"></div>
            <div className="h-3 bg-slate-700/50 rounded w-1/2 mt-2"></div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center p-6">
        <FaExclamationCircle className="text-red-400 text-2xl mx-auto mb-2" />
        <p className="text-slate-300">Failed to load issues</p>
      </div>
    );
  }

  if (!issues?.length) {
    return (
      <div className="text-center p-6">
        <FaRegCheckCircle className="text-slate-400 text-2xl mx-auto mb-2" />
        <p className="text-slate-300">No issues assigned to you</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {issues.map(issue => (
        <div key={issue.id} className="bg-slate-800/50 rounded p-4">
          <div className="flex items-start justify-between">
            <div>
              <a 
                href={issue.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-200 hover:text-white font-medium"
              >
                {issue.title}
              </a>
              <p className="text-sm text-slate-400 mt-1">
                {issue.repository_name} • #{issue.number}
              </p>
            </div>
            <span className={`px-2 py-1 text-xs rounded-full ${
              issue.state === 'open' 
                ? 'bg-emerald-900/20 text-emerald-400' 
                : 'bg-purple-900/20 text-purple-400'
            }`}>
              {issue.state}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ActivityDashboard() {
  const { 
    data: subscriptions,
    isLoading: isLoadingSubscriptions,
    error: subscriptionsError
  } = useGetUserSubscriptionsQuery();

  const {
    data: issues,
    isLoading: isLoadingIssues,
    error: issuesError
  } = useGetAssignedIssuesQuery();

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <StatsCard
          icon={FaGithub}
          title="Active Subscriptions"
          value={subscriptions?.length || 0}
          isLoading={isLoadingSubscriptions}
          error={subscriptionsError}
        />
        <StatsCard
          icon={FaRegClock}
          title="Open Issues"
          value={issues?.filter(i => i.state === 'open').length || 0}
          isLoading={isLoadingIssues}
          error={issuesError}
        />
      </div>

      {/* Recent Activity */}
      <div className="bg-slate-900 rounded-lg overflow-hidden">
        <div className="px-4 py-3 bg-slate-800/50 border-b border-slate-700/50">
          <h3 className="text-slate-300 font-medium">Your Assigned Issues</h3>
        </div>
        <div className="p-4">
          <IssuesList
            issues={issues}
            isLoading={isLoadingIssues}
            error={issuesError}
          />
        </div>
      </div>
    </div>
  );
}