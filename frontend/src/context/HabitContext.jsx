import { createContext, useReducer } from "react";

const HabitContext = createContext();

const habitReducer = (state, action) => {
    switch(action.type) {
        case 'SET_LOADING':
            return {...state, loading:action.payload}
        case 'SET_HABITS':
            return {...state, habits:action.payload, loading:false, error:null}
        case 'ADD_HABIT':
            return {...state, habits:[action.payload, ...state.habits], error:null}
        case 'UPDATE_HABIT':
            return {...state, habits:state.habits.map( habit => habit._id === action.payload._id ? action.payload: habit), error:null}
        case 'DELETE_HABIT':
            return {...state, habits:state.habits.filter( habit => habit._id !== action.payload), error:null}
        case 'SET_ERROR':
            return {...state, error:action.payload, loading:false}
        default:
            return state
        
    }
}
const initialState = {
    habits:[],
    loading:false,
    error:null
};

export const HabitProvider = ({ children }) => {
    const [state, dispatch] = useReducer(habitReducer, initialState);

    return (
        <HabitContext.Provider value={({state, dispatch})}>
            {children}
        </HabitContext.Provider>
    )
}

export { HabitContext }
