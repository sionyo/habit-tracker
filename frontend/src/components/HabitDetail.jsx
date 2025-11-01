import  { useState } from 'react';
import { useHabitContext } from '../hooks/useHabitContext';

const HabitDetail = ({ habit }) => {
  const { dispatch, actions } = useHabitContext();
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(habit.name);
  const [editDescription, setEditDescription] = useState(habit.description || '');
  const [isLoading, setIsLoading] = useState(false);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this habit?')) return;

    setIsLoading(true);
    
    try {
      const response = await fetch(`http://localhost:5000/api/habits/${habit._id}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to delete habit');
      }

      if (data.success) {
        dispatch({ type: 'DELETE_HABIT', payload: habit._id });
      }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = async (e) => {
    e.preventDefault();
    
    if (!editName.trim()) return;

    setIsLoading(true);
    
    try {
      const response = await fetch(`http://localhost:5000/api/habits/${habit._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: editName,
          description: editDescription,
          completed: habit.completed,
          streak: habit.streak
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to update habit');
      }

      if (data.success) {
        dispatch({ type: 'UPDATE_HABIT', payload: data.data });
        setIsEditing(false);
      }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
    } finally {
      setIsLoading(false);
    }
  };

  const toggleComplete = async () => {
    setIsLoading(true);
    
    try {
      const response = await fetch(`http://localhost:5000/api/habits/${habit._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: habit.name,
          description: habit.description,
          completed: !habit.completed,
          streak: !habit.completed ? habit.streak + 1 : habit.streak
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to update habit');
      }

      if (data.success) {
        dispatch({ type: 'UPDATE_HABIT', payload: data.data });
      }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`habit-card ${habit.completed ? 'completed' : ''}`}>
      {isEditing ? (
        <form onSubmit={handleEdit} className="edit-form">
          <input
            type="text"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            className="edit-input"
            required
          />
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            className="edit-textarea"
            rows="2"
          />
          <div className="edit-actions">
            <button 
              type="submit" 
              className="save-button"
              disabled={isLoading}
            >
              {isLoading ? 'Saving...' : 'Save'}
            </button>
            <button 
              type="button" 
              onClick={() => setIsEditing(false)}
              className="cancel-button"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <>
          <div className="habit-header">
            <h3 className="habit-name">{habit.name}</h3>
            <span className={`status-badge ${habit.completed ? 'completed' : 'pending'}`}>
              {habit.completed ? 'Completed' : 'Pending'}
            </span>
          </div>
          
          {habit.description && (
            <p className="habit-description">{habit.description}</p>
          )}
          
          <div className="habit-stats">
            <span className="streak-count">Streak: {habit.streak} days</span>
            <span className="created-date">
              Created: {new Date(habit.createdAt).toLocaleDateString()}
            </span>
          </div>
          
          <div className="habit-actions">
            <button 
              onClick={toggleComplete}
              className={`complete-button ${habit.completed ? 'undo' : 'do'}`}
              disabled={isLoading}
            >
              {isLoading ? '...' : habit.completed ? 'Mark Incomplete' : 'Mark Complete'}
            </button>
            <button 
              onClick={() => setIsEditing(true)}
              className="edit-button"
              disabled={isLoading}
            >
              Edit
            </button>
            <button 
              onClick={handleDelete}
              className="delete-button"
              disabled={isLoading}
            >
              {isLoading ? '...' : 'Delete'}
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default HabitDetail;