import React from 'react';
import { useGoals } from '../context/GoalContext';

export default function StatsBar() {
  const { stats } = useGoals();
  const percent = stats.total ? Math.round((stats.done / stats.total) * 100) : 0;

  return (
    <div className="stats-bar">
      <div className="stat-item">
        <span className="stat-number">{stats.total}</span>
        <span className="stat-label">Total</span>
      </div>
      <div className="stat-divider" />
      <div className="stat-item">
        <span className="stat-number active-num">{stats.active}</span>
        <span className="stat-label">Active</span>
      </div>
      <div className="stat-divider" />
      <div className="stat-item">
        <span className="stat-number done-num">{stats.done}</span>
        <span className="stat-label">Done</span>
      </div>
      <div className="progress-wrap">
        <div className="progress-label">{percent}% Complete</div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${percent}%` }} />
        </div>
      </div>
    </div>
  );
}
