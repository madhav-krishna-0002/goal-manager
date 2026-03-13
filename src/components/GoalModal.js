import React, { useState, useEffect } from 'react';
import { useGoals } from '../context/GoalContext';

const CATEGORIES = ['personal', 'health', 'career', 'finance', 'learning', 'travel'];
const PRIORITIES = ['low', 'medium', 'high'];

const categoryEmoji = {
  personal: '🌟', health: '💪', career: '🚀', finance: '💰', learning: '📚', travel: '✈️',
};

export default function GoalModal({ goal, onClose }) {
  const { addGoal, updateGoal } = useGoals();
  const isEdit = Boolean(goal);

  const [form, setForm] = useState({
    title: goal?.title || '',
    description: goal?.description || '',
    category: goal?.category || 'personal',
    priority: goal?.priority || 'medium',
    deadline: goal?.deadline ? goal.deadline.split('T')[0] : '',
  });
  const [errors, setErrors] = useState({});
  const [shake, setShake] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = 'Title is required';
    else if (form.title.trim().length < 3) e.title = 'Min 3 characters';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }
    const data = { ...form, deadline: form.deadline ? new Date(form.deadline).toISOString() : null };
    if (isEdit) updateGoal(goal.id, data);
    else addGoal(data);
    onClose();
  };

  const set = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((er) => ({ ...er, [field]: undefined }));
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className={`modal-card ${shake ? 'shake' : ''}`} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{isEdit ? 'Edit Goal' : 'New Goal'}</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label>Goal Title *</label>
            <input
              type="text"
              placeholder="What do you want to achieve?"
              value={form.title}
              onChange={set('title')}
              className={errors.title ? 'input-error' : ''}
              autoFocus
            />
            {errors.title && <span className="error-msg">{errors.title}</span>}
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              placeholder="Add details about your goal..."
              value={form.description}
              onChange={set('description')}
              rows={3}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Category</label>
              <select value={form.category} onChange={set('category')}>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{categoryEmoji[c]} {c.charAt(0).toUpperCase() + c.slice(1)}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Priority</label>
              <select value={form.priority} onChange={set('priority')}>
                {PRIORITIES.map((p) => (
                  <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Deadline (optional)</label>
            <input type="date" value={form.deadline} onChange={set('deadline')} min={new Date().toISOString().split('T')[0]} />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary">
              {isEdit ? 'Save Changes' : 'Create Goal'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
