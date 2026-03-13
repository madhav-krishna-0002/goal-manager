import React, { useState } from 'react';
import { useGoals } from '../context/GoalContext';

const categoryEmoji = {
  personal: '🌟', health: '💪', career: '🚀', finance: '💰', learning: '📚', travel: '✈️',
};

const priorityColor = {
  low: '#4ade80', medium: '#facc15', high: '#f87171',
};

function formatDate(iso) {
  if (!iso) return null;
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function isOverdue(deadline, done) {
  if (!deadline || done) return false;
  return new Date(deadline) < new Date();
}

export default function GoalCard({ goal, onEdit }) {
  const { toggleDone, deleteGoal } = useGoals();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = () => {
    if (!confirmDelete) { setConfirmDelete(true); return; }
    setDeleting(true);
    setTimeout(() => deleteGoal(goal.id), 350);
  };

  const overdue = isOverdue(goal.deadline, goal.done);

  return (
    <div className={`goal-card ${goal.done ? 'goal-done' : ''} ${deleting ? 'goal-deleting' : ''}`}>
      <div className="goal-card-top">
        <button
          className={`goal-checkbox ${goal.done ? 'checked' : ''}`}
          onClick={() => toggleDone(goal.id)}
          title={goal.done ? 'Mark as active' : 'Mark as done'}
        >
          {goal.done && <span className="checkmark">✓</span>}
        </button>

        <div className="goal-main">
          <div className="goal-meta">
            <span className="goal-category">{categoryEmoji[goal.category]} {goal.category}</span>
            <span className="goal-priority" style={{ color: priorityColor[goal.priority] }}>
              ● {goal.priority}
            </span>
          </div>
          <h3 className={`goal-title ${goal.done ? 'strikethrough' : ''}`}>{goal.title}</h3>
          {goal.description && <p className="goal-desc">{goal.description}</p>}
        </div>
      </div>

      <div className="goal-card-footer">
        <div className="goal-dates">
          {goal.deadline && (
            <span className={`goal-deadline ${overdue ? 'overdue' : ''}`}>
              {overdue ? '⚠️' : '📅'} {formatDate(goal.deadline)}
            </span>
          )}
          {goal.done && goal.completedAt && (
            <span className="goal-completed">✅ Completed {formatDate(goal.completedAt)}</span>
          )}
          {!goal.deadline && !goal.done && (
            <span className="goal-created">Created {formatDate(goal.createdAt)}</span>
          )}
        </div>

        <div className="goal-actions">
          {confirmDelete ? (
            <>
              <button className="btn-confirm-del" onClick={handleDelete}>Delete?</button>
              <button className="btn-cancel-del" onClick={() => setConfirmDelete(false)}>No</button>
            </>
          ) : (
            <>
              <button className="btn-edit" onClick={() => onEdit(goal)} title="Edit">✏️</button>
              <button className="btn-delete" onClick={handleDelete} title="Delete">🗑️</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
