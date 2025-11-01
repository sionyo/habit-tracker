import { useContext } from 'react'
import { HabitContext } from '../context/HabitContext'

export const useHabitContext = () => {
    const context = useContext(HabitContext);
    if(!context) {
        throw new Error('usehabitcontext must be used within a habit provider')
    }
    return context
}