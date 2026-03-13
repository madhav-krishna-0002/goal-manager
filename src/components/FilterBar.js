import React from 'react';
import { useGoals } from '../context/GoalContext';

const FILTERS = [
  { key: 'all', label: 'All Goals' },
  { key: 'active', label: 'Active' },
  { key: 'done', label: 'Completed' },
];

export default function FilterBar() {
  const { filter, setFilter } = useGoals();

  return (
    <div className="filter-bar">
      {FILTERS.map((f) => (
        <button
          key={f.key}
          className={`filter-btn ${filter === f.key ? 'filter-active' : ''}`}
          onClick={() => setFilter(f.key)}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
