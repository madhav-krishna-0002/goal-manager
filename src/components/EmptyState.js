import React from 'react';

export default function EmptyState({ filter, onAdd }) {
  const messages = {
    all: { emoji: '🎯', title: 'No goals yet', sub: 'Start by creating your first goal!' },
    active: { emoji: '🏆', title: 'No active goals', sub: 'All goals are done — amazing!' },
    done: { emoji: '💤', title: 'Nothing completed yet', sub: 'Complete a goal to see it here.' },
  };
  const m = messages[filter] || messages.all;

  return (
    <div className="empty-state">
      <div className="empty-emoji">{m.emoji}</div>
      <h3>{m.title}</h3>
      <p>{m.sub}</p>
      {filter === 'all' && (
        <button className="btn-primary" onClick={onAdd}>Create First Goal</button>
      )}
    </div>
  );
}
