import axios from 'axios';

// const API_URL = 'http://localhost:4000/api';///
const API_URL = 'https://node-seq-mysql.onrender.com/api';

// Register Action
export const register = (username, email, password) => async (dispatch) => {
  try {
    const response = await axios.post(`${API_URL}/auth/register`, { 
      username, 
      email, 
      password 
    });
    return { success: true, message: response.data.message };
  } catch (error) {
    console.error('Registration failed:', error);
    const errorMessage = error.response?.data?.message || 'Registration failed';
    return { success: false, error: errorMessage };
  }
};

// Login Action
export const login = (email, password) => async (dispatch) => {
  try {
    const response = await axios.post(`${API_URL}/auth/login`, { email, password });
    dispatch({ type: 'LOGIN', payload: response.data.token });
    return { success: true, token: response.data.token };
  } catch (error) {
    console.error('Login failed:', error);
    const errorMessage = error.response?.data?.message || 'Login failed';
    return { success: false, error: errorMessage };
  }
};

// Logout Action
export const logout = () => (dispatch) => {
  localStorage.removeItem('token');
  dispatch({ type: 'LOGOUT' });
  return { success: true };
};

// Fetch Tasks Action
export const getTasks = (token) => async (dispatch) => {
  try {
    const response = await axios.get(`${API_URL}/tasks`, {
      headers: { 'x-auth-token': token },
    });
    dispatch({ type: 'SET_TASKS', payload: response.data });
    return { success: true };
  } catch (error) {
    console.error('Failed to fetch tasks:', error);
    const errorMessage = error.response?.data?.message || 'Failed to fetch tasks';
    return { success: false, error: errorMessage };
  }
};

// Add Task Action
export const addTask = (task, token) => async (dispatch) => {
  try {
    const response = await axios.post(
      `${API_URL}/addtasks`,
      task,
      { 
        headers: { 
          'Content-Type': 'application/json',
          'x-auth-token': token 
        } 
      }
    );
    dispatch({ type: 'ADD_TASK', payload: response.data });
    return { success: true, task: response.data };
  } catch (error) {
    console.error('Failed to add task:', error);
    const errorMessage = error.response?.data?.message || 'Failed to add task';
    return { success: false, error: errorMessage };
  }
};

// Update Task Action
export const updateTask = (id, status, token) => async (dispatch) => {
  try {
    const response = await axios.put(
      `${API_URL}/updatetasks/${id}`,
      { status },
      { headers: { 'x-auth-token': token } }
    );
    dispatch({ type: 'UPDATE_TASK', payload: response.data });
    return { success: true, task: response.data };
  } catch (error) {
    console.error('Failed to update task:', error);
    const errorMessage = error.response?.data?.message || 'Failed to update task';
    return { success: false, error: errorMessage };
  }
};

// Delete Task Action
export const deleteTask = (id, token) => async (dispatch) => {
  try {
    await axios.delete(`${API_URL}/deletetask/${id}`, {
      headers: { 'x-auth-token': token },
    });
    dispatch({ type: 'DELETE_TASK', payload: id });
    return { success: true };
  } catch (error) {
    console.error('Failed to delete task:', error);
    const errorMessage = error.response?.data?.message || 'Failed to delete task';
    return { success: false, error: errorMessage };
  }
};