import  { useEffect } from 'react';
import { useHabitContext } from '../hooks/useHabitContext';
import HabitDetail from '../components/HabitDetail';

const Home = () => {
  const { state, dispatch } = useHabitContext();

  useEffect(() => {
    const fetchHabits = async () => {
      dispatch({ type: 'SET_LOADING', payload: true });
      
      try {
        const response = await fetch('http://localhost:5000/api/habits');
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Failed to fetch habits');
        }

        if (data.success) {
          dispatch({ type: 'SET_HABITS', payload: data.data });
        }
      } catch (error) {
        dispatch({ type: 'SET_ERROR', payload: error.message });
      } finally {
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    };

    fetchHabits();
  }, [dispatch]);

  if (state.loading) {
    return (
      <div className="home-container">
        <div className="loading-spinner">Loading habits...</div>
      </div>
    );
  }

  return (
    <div className="home-container">
      <div className="home-header">
        <h1 className="home-title">My Habits</h1>
        <p className="home-subtitle">Track your daily routines and build better habits</p>
      </div>

      {state.error && (
        <div className="error-banner">
          {state.error}
        </div>
      )}

      <div className="habits-grid">
        {state.habits.length === 0 ? (
          <div className="empty-state">
            <p>No habits yet. Add your first habit to get started!</p>
          </div>
        ) : (
          state.habits.map(habit => (
            <HabitDetail key={habit._id} habit={habit} />
          ))
        )}
      </div>
    </div>
  );
};

export default Home;