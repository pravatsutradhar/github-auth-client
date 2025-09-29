import React from 'react';
import { Link } from 'react-router-dom';
import { useGetUserSubscriptionsQuery } from '../subscription/subscriptionApiSlice';
import { useGetAssignedIssuesQuery } from '../issues/issuesApiSlice';

export default function ActivityStats() {
  const { data: subscriptions } = useGetUserSubscriptionsQuery();
  const { data: issues } = useGetAssignedIssuesQuery();

  return (
    <div className="bg-slate-900 rounded-lg overflow-hidden">
      <div className="px-4 py-3 bg-slate-800/50 border-b border-slate-700/50">
        <h3 className="text-slate-300 font-medium">Your Activity</h3>
      </div>
      <div className="divide-y divide-slate-700/20">
        <div className="px-4 py-3 flex items-center justify-between">
          <Link to="/subscriptions" className="text-slate-300 hover:text-white">
            Subscriptions
          </Link>
          <span className="text-slate-400">{subscriptions?.length || 0}</span>
        </div>
        <div className="px-4 py-3 flex items-center justify-between">
          <Link to="/issues" className="text-slate-300 hover:text-white">
            Issues Assigned
          </Link>
          <span className="text-slate-400">{issues?.length || 0}</span>
        </div>
      </div>
    </div>
  );
}