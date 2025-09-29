import React from 'react';
import { FaBell, FaClock, FaTag } from 'react-icons/fa';
import { useUpdateSubscriptionMutation } from '../subscription/subscriptionApiSlice';

export default function SubscriptionSettings({ subscription, onClose }) {
  const [updateSubscription, { isLoading }] = useUpdateSubscriptionMutation();
  const [settings, setSettings] = React.useState({
    frequency: subscription.frequency || 'daily',
    notifyIssues: subscription.preferences?.issues ?? true,
    notifyPRs: subscription.preferences?.pullRequests ?? true,
    labels: subscription.preferences?.labels || []
  });

  const handleChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateSubscription({
        subscriptionId: subscription._id,
        frequency: settings.frequency,
        preferences: {
          issues: settings.notifyIssues,
          pullRequests: settings.notifyPRs,
          labels: settings.labels
        }
      }).unwrap();
      onClose();
    } catch (err) {
      console.error('Failed to update subscription:', err);
    }
  };

  return (
    <div className="p-4 space-y-4">
      <h3 className="text-lg font-medium text-slate-200 mb-4">
        Notification Settings
      </h3>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Frequency Settings */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            <FaClock className="inline-block mr-2" />
            Notification Frequency
          </label>
          <select
            value={settings.frequency}
            onChange={(e) => handleChange('frequency', e.target.value)}
            className="w-full px-3 py-2 bg-slate-800/50 border border-slate-700/50 rounded text-slate-300"
          >
            <option value="daily">Daily Digest</option>
            <option value="weekly">Weekly Summary</option>
            <option value="monthly">Monthly Report</option>
          </select>
        </div>

        {/* Notification Types */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            <FaBell className="inline-block mr-2" />
            What to notify about
          </label>
          <div className="space-y-2">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={settings.notifyIssues}
                onChange={(e) => handleChange('notifyIssues', e.target.checked)}
                className="mr-2 rounded border-slate-700/50 bg-slate-800/50"
              />
              <span className="text-slate-300">New Issues</span>
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={settings.notifyPRs}
                onChange={(e) => handleChange('notifyPRs', e.target.checked)}
                className="mr-2 rounded border-slate-700/50 bg-slate-800/50"
              />
              <span className="text-slate-300">Pull Requests</span>
            </label>
          </div>
        </div>

        {/* Label Filters */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            <FaTag className="inline-block mr-2" />
            Filter by Labels (optional)
          </label>
          <input
            type="text"
            value={settings.labels.join(', ')}
            onChange={(e) => handleChange('labels', e.target.value.split(',').map(l => l.trim()).filter(Boolean))}
            placeholder="bug, enhancement, help wanted"
            className="w-full px-3 py-2 bg-slate-800/50 border border-slate-700/50 rounded text-slate-300"
          />
          <p className="mt-1 text-xs text-slate-400">
            Separate labels with commas
          </p>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-slate-300 hover:text-white"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className="px-4 py-2 bg-[#47B4B4] hover:bg-[#3A9292] text-white font-medium rounded disabled:opacity-50"
          >
            {isLoading ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  );
}