import { createStore, combineReducers, applyMiddleware } from 'redux';
import { thunk } from 'redux-thunk';

// Get initial token from localStorage
const initialState = {
  auth: { token: localStorage.getItem('token') },
  tasks: []
};

// Reducer for authentication
const authReducer = (state = initialState.auth, action) => {
  switch (action.type) {
    case 'LOGIN':
      localStorage.setItem('token', action.payload);
      return { ...state, token: action.payload };
    case 'LOGOUT':
      localStorage.removeItem('token');
      return { ...state, token: null };
    default:
      return state;
  }
};

// Reducer for tasks
const tasksReducer = (state = [], action) => {
  switch (action.type) {
    case 'SET_TASKS':
      return action.payload;
    case 'ADD_TASK':
      return [...state, action.payload];
    case 'UPDATE_TASK':
      return state.map((task) =>
        task._id === action.payload._id ? action.payload : task
      );
    case 'DELETE_TASK':
      return state.filter((task) => task._id !== action.payload);
    default:
      return state;
  }
};

// Combine reducers
const rootReducer = combineReducers({
  auth: authReducer,
  tasks: tasksReducer,
});

// Create Redux store with thunk middleware
const store = createStore(rootReducer, applyMiddleware(thunk));

export default store;