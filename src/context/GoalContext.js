import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const GoalContext = createContext();

const ACTIONS = {
  ADD_GOAL: 'ADD_GOAL',
  UPDATE_GOAL: 'UPDATE_GOAL',
  DELETE_GOAL: 'DELETE_GOAL',
  TOGGLE_DONE: 'TOGGLE_DONE',
  SET_FILTER: 'SET_FILTER',
};

const initialState = {
  goals: JSON.parse(localStorage.getItem('goals')) || [],
  filter: 'all',
};

function reducer(state, action) {
  switch (action.type) {
    case ACTIONS.ADD_GOAL:
      return { ...state, goals: [action.payload, ...state.goals] };
    case ACTIONS.UPDATE_GOAL:
      return {
        ...state,
        goals: state.goals.map((g) =>
          g.id === action.payload.id ? { ...g, ...action.payload } : g
        ),
      };
    case ACTIONS.DELETE_GOAL:
      return { ...state, goals: state.goals.filter((g) => g.id !== action.payload) };
    case ACTIONS.TOGGLE_DONE:
      return {
        ...state,
        goals: state.goals.map((g) =>
          g.id === action.payload
            ? { ...g, done: !g.done, completedAt: !g.done ? new Date().toISOString() : null }
            : g
        ),
      };
    case ACTIONS.SET_FILTER:
      return { ...state, filter: action.payload };
    default:
      return state;
  }
}

export function GoalProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    localStorage.setItem('goals', JSON.stringify(state.goals));
  }, [state.goals]);

  const addGoal = (data) => {
    dispatch({
      type: ACTIONS.ADD_GOAL,
      payload: {
        id: uuidv4(),
        title: data.title,
        description: data.description || '',
        category: data.category || 'personal',
        priority: data.priority || 'medium',
        deadline: data.deadline || null,
        done: false,
        createdAt: new Date().toISOString(),
        completedAt: null,
      },
    });
  };

  const updateGoal = (id, data) => {
    dispatch({ type: ACTIONS.UPDATE_GOAL, payload: { id, ...data } });
  };

  const deleteGoal = (id) => {
    dispatch({ type: ACTIONS.DELETE_GOAL, payload: id });
  };

  const toggleDone = (id) => {
    dispatch({ type: ACTIONS.TOGGLE_DONE, payload: id });
  };

  const setFilter = (filter) => {
    dispatch({ type: ACTIONS.SET_FILTER, payload: filter });
  };

  const filteredGoals = state.goals.filter((g) => {
    if (state.filter === 'active') return !g.done;
    if (state.filter === 'done') return g.done;
    return true;
  });

  const stats = {
    total: state.goals.length,
    done: state.goals.filter((g) => g.done).length,
    active: state.goals.filter((g) => !g.done).length,
  };

  return (
    <GoalContext.Provider
      value={{ goals: filteredGoals, allGoals: state.goals, filter: state.filter, stats, addGoal, updateGoal, deleteGoal, toggleDone, setFilter }}
    >
      {children}
    </GoalContext.Provider>
  );
}

export const useGoals = () => useContext(GoalContext);
