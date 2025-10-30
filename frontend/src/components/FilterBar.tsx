import React from 'react';
import type { FetchDocumentsParams } from '../api/documentService';

interface FilterBarProps {
  filters: FetchDocumentsParams;
  onChange: (partial: Partial<FetchDocumentsParams>) => void;
  onExportCSV: () => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ filters, onChange, onExportCSV }) => {
  const setField = (k: keyof FetchDocumentsParams, v: string | number | undefined) =>
    onChange({ [k]: v });

  return (
    <div className="flex flex-col gap-4 mb-4">
  
      <div className="flex flex-wrap items-end gap-4">

        <div className="flex flex-col grow min-w-[180px]">
          <label className="text-sm font-semibold text-gray-700 mb-2">Search</label>
          <div className="relative">
            <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              placeholder="Search documents..."
              value={filters.search || ''}
              onChange={e => setField('search', e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
            />
          </div>
        </div>


        <div className="flex flex-col min-w-[150px]">
          <label className="text-sm font-semibold text-gray-700 mb-2">Start Date</label>
          <div className="relative">
            <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <input
              type="date"
              value={filters.startDate || ''}
              onChange={e => setField('startDate', e.target.value)}
              placeholder="dd-mm-yyyy"
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all cursor-pointer"
            />
          </div>
        </div>

  
        <div className="flex flex-col min-w-[150px]">
          <label className="text-sm font-semibold text-gray-700 mb-2">End Date</label>
          <div className="relative ">
            <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 " fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <input
              type="date"
              value={filters.endDate || ''}
              onChange={e => setField('endDate', e.target.value)}
              placeholder="dd-mm-yyyy"
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all cursor-pointer"
            />
          </div>
        </div>

 
        <div className="flex flex-col grow min-w-[180px]">
          <label className="text-sm font-semibold text-gray-700 mb-2">Tags</label>
          <div className="relative">
            <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
            </svg>
            <input
              placeholder="Enter tags (comma separated)"
              value={filters.tags || ''}
              onChange={e => setField('tags', e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
            />
          </div>
        </div>
      </div>
      
      <div className="flex flex-wrap items-end gap-4">

        <div className="flex flex-col">
          <label className="text-sm font-semibold text-gray-700 mb-2">Sort by</label>
          <div className="flex gap-2">
            <select
              value={filters.sortBy}
              onChange={e => setField('sortBy', e.target.value)}
              className="px-4 py-2.5 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all bg-white cursor-pointer"
            >
              <option value="createdAt">Created At</option>
              <option value="amount">Amount</option>
              <option value="title">Title</option>
              <option value="score">Text Relevance (search only)</option>
            </select>
            <select
              value={filters.sortOrder}
              onChange={e => setField('sortOrder', e.target.value as 'asc' | 'desc')}
              className="px-4 py-2.5 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all bg-white cursor-pointer"
            >
              <option value="desc">Desc</option>
              <option value="asc">Asc</option>
            </select>
          </div>
        </div>


        <div className="flex flex-col">
          <label className="text-sm font-semibold text-gray-700 mb-2">Show</label>
          <select
            value={filters.limit}
            onChange={e => setField('limit', parseInt(e.target.value))}
            className="px-4 py-2.5 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all bg-white cursor-pointer"
          >
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="25">25</option>
            <option value="50">50</option>
          </select>
        </div>

  
        <div className="flex items-center gap-2 ml-auto">
          <button
            onClick={() => onChange({ search: '', startDate: '', endDate: '', tags: '', page: 1 })}
            className="px-5 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all font-medium text-gray-700 cursor-pointer"
          >
            Reset
          </button>
          <button
            onClick={onExportCSV}
            className="px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all font-medium cursor-pointer"
          >
            Export CSV
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;