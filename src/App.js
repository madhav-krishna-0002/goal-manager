import React, { useState } from 'react';
import { GoalProvider, useGoals } from './context/GoalContext';
import GoalCard from './components/GoalCard';
import GoalModal from './components/GoalModal';
import StatsBar from './components/StatsBar';
import FilterBar from './components/FilterBar';
import EmptyState from './components/EmptyState';
import './App.css';

function GoalList() {
  const { goals, filter } = useGoals();
  const [modal, setModal] = useState(null); // null | 'create' | goalObject

  const openCreate = () => setModal('create');
  const openEdit = (goal) => setModal(goal);
  const closeModal = () => setModal(null);

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-inner">
          <div className="logo-wrap">
            <div className="logo-icon">◈</div>
            <div>
              <h1 className="app-title">GoalForge</h1>
              <p className="app-subtitle">Build the life you want</p>
            </div>
          </div>
          <button className="btn-primary btn-add" onClick={openCreate}>
            <span className="btn-plus">+</span> New Goal
          </button>
        </div>
      </header>

      {/* Stats */}
      <main className="app-main">
        <StatsBar />
        <FilterBar />

        {/* Goal List */}
        {goals.length === 0 ? (
          <EmptyState filter={filter} onAdd={openCreate} />
        ) : (
          <div className="goal-list">
            {goals.map((g) => (
              <GoalCard key={g.id} goal={g} onEdit={openEdit} />
            ))}
          </div>
        )}
      </main>

      {/* Modal */}
      {modal && (
        <GoalModal
          goal={modal === 'create' ? null : modal}
          onClose={closeModal}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <GoalProvider>
      <GoalList />
    </GoalProvider>
  );
}
