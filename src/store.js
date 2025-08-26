// store.js
import { createStore, combineReducers } from 'redux';
import { v4 as uuidv4 } from 'uuid';

// Actions
const ADD_TASK = 'ADD_TASK';
const TOGGLE_TASK = 'TOGGLE_TASK';
const EDIT_TASK = 'EDIT_TASK';
const DELETE_TASK = 'DELETE_TASK';
const SET_FILTER = 'SET_FILTER';

// Action Creators
const addTask = (description) => ({
    type: ADD_TASK,
    payload: { id: uuidv4(), description, isDone: false, initiatedAt: new Date().toISOString() }
});
const toggleTask = (id) => ({ type: TOGGLE_TASK, payload: id });
const editTask = (id, taskData) => ({ type: EDIT_TASK, payload: { id, ...taskData } });
const setFilter = (filter) => ({ type: SET_FILTER, payload: filter });

// Reducers
const tasksReducer = (state = [], action) => {
    switch (action.type) {
        case ADD_TASK:
            return [...state, action.payload];
        case TOGGLE_TASK:
            return state.map(task =>
                task.id === action.payload ? { ...task, isDone: !task.isDone } : task
            );
        case EDIT_TASK:
            return state.map(task =>
                task.id === action.payload.id ? { ...task, description: action.payload.description, endDateTime: action.payload.endDateTime, alarmTime: action.payload.alarmTime } : task
            );
        case DELETE_TASK:
            return state.filter(task => task.id !== action.payload);
        default:
            return state;
    }
};

const filterReducer = (state = 'ALL', action) => {
    if (action.type === SET_FILTER) return action.payload;
    return state;
};

const rootReducer = combineReducers({
    tasks: tasksReducer,
    filter: filterReducer
});

const store = createStore(rootReducer);

export { store, addTask, toggleTask, editTask, setFilter };