'use client';

import { FilterType } from '@/types';

interface FilterBarProps {
  filter: FilterType;
  onFilterChange: (f: FilterType) => void;
  activeCount: number;
  completedCount: number;
}

export default function FilterBar({
  filter,
  onFilterChange,
  activeCount,
  completedCount,
}: FilterBarProps) {
  const filters: { label: string; value: FilterType; count: number }[] = [
    { label: 'All', value: 'all', count: activeCount + completedCount },
    { label: 'Active', value: 'active', count: activeCount },
    { label: 'Completed', value: 'completed', count: completedCount },
  ];

  return (
    <div className="flex gap-2 mb-2">
      {filters.map((f) => (
        <button
          key={f.value}
          onClick={() => onFilterChange(f.value)}
          className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-150 ${
            filter === f.value
              ? 'bg-indigo-100 text-indigo-700'
              : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
          }`}
        >
          {f.label}
          <span
            className={`text-xs px-1.5 py-0.5 rounded-full ${
              filter === f.value
                ? 'bg-indigo-200 text-indigo-700'
                : 'bg-gray-200 text-gray-500'
            }`}
          >
            {f.count}
          </span>
        </button>
      ))}
    </div>
  );
}
