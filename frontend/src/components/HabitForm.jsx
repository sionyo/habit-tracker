import { useState } from 'react'
import { useHabitContext } from '../hooks/useHabitContext';

const HabitForm = () => {
    const { state, dispatch } = useHabitContext();
    const [name, setName] = useState('');
    const [description, setDescription] = useState('')

    const handleSubmit = async (e) => {
        e.preventDefault();

        if(!name.trim()) return;

        dispatch({ type: 'set_LOADING'});

        try {
            const response = await fetch('http://localhost:5000/api/habits', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name, description }),
            })

            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.message || 'failed to create a habit')
            }

            if(data.success) {
                dispatch({type: 'ADD_HABIT', payload: data.data});
                setName('');
                setDescription('');
            }
        } catch(error) {
            dispatch({ type: 'SET_ERROR', payload: error.message})
        } finally {
            dispatch({ type: 'SET_LOADING', payload:false})
        }
    }

    return (
        <div className="habit-form-container">
            <h2 className="form-title">Add a New Habit!</h2>
            <form onSubmit = {handleSubmit} className='habit-form'>
                <div className="form-group">
                    <label htmlFor='name' className='form-label'>Habit Name</label>
                    <input
                        type='text'
                        id='name'
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className='form-input'
                        placeholder='Enter habit name'
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="description" className='form-label'> Description </label>
                    <textarea
                        id ='description'
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className='form-textarea'
                        placeholder='Enter habit description (optional)'
                        rows = '3'
                    />
                </div>

                <button
                    type = 'submit'
                    className = 'submit-button'
                    disabled = {state.loading}
                >
                    {state.loading ? 'Adding...' : 'Add Habit'}
                </button>

                {state.error && <p className='error-message'>{state.error}</p>}
            </form>
        </div>
    )
}
export default HabitForm;
