import React from 'react';
import { FaGithub, FaStar, FaExclamationCircle } from 'react-icons/fa';
import { useListReposQuery, useGetLanguagesQuery, useSubscribeMutation, useAddRepoByUrlMutation } from './repoApiSlice';
import RepoFilters from './RepoFilters';
import Pagination from './Pagination';

function LoadingSkeleton() {
  return (
    <div className="bg-slate-900 rounded-lg overflow-hidden">
      <div className="px-4 py-3 bg-slate-800/50 border-b border-slate-700/50">
        <div className="h-5 bg-slate-700/50 rounded w-32 animate-pulse"></div>
        <div className="h-4 bg-slate-700/30 rounded w-64 mt-2 animate-pulse"></div>
      </div>
      <div className="divide-y divide-slate-700/20">
        {[1, 2, 3].map(i => (
          <div key={i} className="px-4 py-3 flex items-center justify-between animate-pulse">
            <div className="flex-1">
              <div className="h-4 bg-slate-700/50 rounded w-2/3 mb-2"></div>
              <div className="h-3 bg-slate-700/30 rounded w-1/3"></div>
            </div>
            <div className="h-8 bg-slate-700/50 rounded w-16"></div>
          </div>
        ))}
      </div>
    </div>
  );
}

function RepoCard({ repo, isSubscribed }) {
  const [subscribe, { isLoading: isSubscribing }] = useSubscribeMutation();
  const [subscriptionStatus, setSubscriptionStatus] = React.useState(isSubscribed);

  const handleSubscribe = async () => {
    try {
      if (!repo.id) {
        console.error('Repository ID is missing');
        return;
      }
      await subscribe(repo.id).unwrap();
      setSubscriptionStatus(true);
    } catch (err) {
      console.error('Failed to subscribe:', err);
    }
  };

  return (
    <div className="py-3 px-4 border-b border-slate-700/20 flex items-center justify-between hover:bg-slate-800/30">
      <div className="flex-1">
        <a 
          href={`https://github.com/${repo.owner}/${repo.name}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-300 hover:text-white font-mono"
        >
          {repo.owner}/{repo.name}
        </a>
        <div className="text-sm text-slate-400 mt-1">
          <span>{repo.stars || 0} stars</span>
          <span className="mx-2">•</span>
          <span>{repo.issues || 0} issues</span>
        </div>
      </div>
      {subscriptionStatus ? (
        <span className="px-4 py-1 bg-emerald-600/20 text-emerald-400 text-sm font-medium rounded">
          ADDED!
        </span>
      ) : (
        <button
          onClick={handleSubscribe}
          disabled={isSubscribing}
          className="px-4 py-1 bg-[#47B4B4] hover:bg-[#3A9292] text-white text-sm font-medium rounded transition-colors disabled:opacity-50"
        >
          {isSubscribing ? '...' : 'ADD'}
        </button>
      )}
    </div>
  );
}

export default function RepoList() {
  const [repoUrl, setRepoUrl] = React.useState('');
  const [filters, setFilters] = React.useState({
    search: '',
    language: 'all',
    sort: 'stars',
    page: 1,
    limit: 20
  });

  const { data, isLoading, isError, error } = useListReposQuery(filters);
  const { data: languages, isLoading: isLoadingLanguages } = useGetLanguagesQuery();
  const [addRepoByUrl, { isLoading: isAddingRepo }] = useAddRepoByUrlMutation();

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value, page: 1 }));
  };

  const handlePageChange = (newPage) => {
    setFilters(prev => ({ ...prev, page: newPage }));
  };

  const handleAddRepo = async (e) => {
    e.preventDefault();
    if (!repoUrl.trim()) return;
    
    try {
      await addRepoByUrl({ url: repoUrl }).unwrap();
      setRepoUrl('');
    } catch (err) {
      console.error('Failed to add repository:', err);
      // You might want to show an error message to the user here
    }
  };

  if (isLoading) return <LoadingSkeleton />;

  if (isError) {
    return (
      <div className="p-4 bg-red-900/20 border border-red-700/20 rounded text-center">
        <FaExclamationCircle className="text-red-400 text-2xl mx-auto mb-2" />
        <h3 className="text-red-400 font-medium mb-1">Failed to load repositories</h3>
        <p className="text-sm text-red-300">{error?.message || 'Please try again later'}</p>
      </div>
    );
  }

  // Convert data to array if it's not already
  const repositories = Array.isArray(data) ? data : data?.repositories || [];

  return (
    <div className="space-y-6">
      {/* Add Repository Form */}
      <div className="bg-slate-900 rounded-lg overflow-hidden">
        <div className="px-4 py-3 bg-slate-800/50 border-b border-slate-700/50">
          <h3 className="text-slate-300 font-medium">Add another repo by pasting the full repo URL</h3>
        </div>
        <div className="p-4">
          <form onSubmit={handleAddRepo} className="flex gap-3">
            <input
              type="text"
              value={repoUrl}
              onChange={(e) => setRepoUrl(e.target.value)}
              placeholder="full url e.g. https://github.com/schneems/sextant"
              className="flex-1 px-3 py-2 bg-slate-800/50 border border-slate-700/50 rounded text-slate-300 placeholder-slate-500"
            />
            <button
              type="submit"
              disabled={isAddingRepo || !repoUrl}
              className="px-6 py-2 bg-[#47B4B4] hover:bg-[#3A9292] text-white font-medium rounded disabled:opacity-50"
            >
              {isAddingRepo ? 'Adding...' : 'ADD REPO'}
            </button>
          </form>
        </div>
      </div>

      {/* Repository List */}
      <div className="bg-slate-900 rounded-lg overflow-hidden">
        <div className="px-4 py-3 bg-slate-800/50 border-b border-slate-700/50">
          <h3 className="text-slate-300 font-medium">Your repos</h3>
          <p className="text-sm text-slate-400 mt-1">Only repos that have GitHub issues enabled are shown</p>
        </div>
        <RepoFilters
          filters={filters}
          onFilterChange={handleFilterChange}
          languages={languages}
          isLoadingLanguages={isLoadingLanguages}
        />
        {repositories.length === 0 ? (
          <div className="p-6 text-center">
            <FaGithub className="text-slate-400 text-2xl mx-auto mb-2" />
            <h3 className="text-slate-300 font-medium mb-1">No Repositories Found</h3>
            <p className="text-sm text-slate-400">Add your first repository using the form above.</p>
          </div>
        ) : (
          <>
            <div className="divide-y divide-slate-700/20">
              {repositories.map((repo) => (
                <RepoCard 
                  key={`${repo.owner}/${repo.name}`} 
                  repo={repo}
                  isSubscribed={repo.isSubscribed}
                />
              ))}
            </div>
            <Pagination
              currentPage={data?.pagination?.current || 1}
              totalPages={data?.pagination?.pages || 1}
              onPageChange={handlePageChange}
              isLoading={isLoading}
            />
          </>
        )}
      </div>
    </div>
  );
}
