import React from 'react';
import { FaSearch, FaFilter, FaSortAmountDown } from 'react-icons/fa';

export default function RepoFilters({ 
  filters, 
  onFilterChange, 
  languages, 
  isLoadingLanguages 
}) {
  return (
    <div className="p-4 border-b border-slate-700/50 space-y-4">
      {/* Search */}
      <div className="relative">
        <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
        <input
          type="text"
          value={filters.search}
          onChange={(e) => onFilterChange('search', e.target.value)}
          placeholder="Search repositories..."
          className="w-full pl-10 pr-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded text-slate-300 placeholder-slate-500"
        />
      </div>

      <div className="flex gap-4">
        {/* Language Filter */}
        <div className="flex-1">
          <label className="block text-sm font-medium text-slate-400 mb-1">
            <FaFilter className="inline-block mr-2" />
            Language
          </label>
          <select
            value={filters.language}
            onChange={(e) => onFilterChange('language', e.target.value)}
            className="w-full px-3 py-1.5 bg-slate-800/50 border border-slate-700/50 rounded text-slate-300"
            disabled={isLoadingLanguages}
          >
            <option value="all">All Languages</option>
            {languages?.map(lang => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>
        </div>

        {/* Sort Options */}
        <div className="flex-1">
          <label className="block text-sm font-medium text-slate-400 mb-1">
            <FaSortAmountDown className="inline-block mr-2" />
            Sort by
          </label>
          <select
            value={filters.sort}
            onChange={(e) => onFilterChange('sort', e.target.value)}
            className="w-full px-3 py-1.5 bg-slate-800/50 border border-slate-700/50 rounded text-slate-300"
          >
            <option value="stars">Stars</option>
            <option value="issues">Issues</option>
            <option value="recent">Recently Added</option>
          </select>
        </div>
      </div>
    </div>
  );
}