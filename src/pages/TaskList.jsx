import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { getTasks, addTask, updateTask, deleteTask, logout } from '../redux/actions/index';

const TaskList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token } = useSelector((state) => state.auth);
  const tasks = useSelector((state) => state.tasks);
  
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTask, setNewTask] = useState({
    title: '',
    status: 'Pending'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!token) {
      navigate('/');
      return;
    }
    dispatch(getTasks(token));
  }, [token, dispatch, navigate]);

  // Handle Logout
  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  // Handle Add Task Form
  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!newTask.title.trim()) {
      setError('Title is required');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await dispatch(addTask(newTask, token));
      
      if (result.success) {
        setNewTask({ title: '', status: 'Pending' });
        setShowAddForm(false);
        setError('');
      } else {
        setError(result.error || 'Failed to add task');
      }
    } catch (err) {
      setError('An error occurred while adding task');
    } finally {
      setLoading(false);
    }
  };

  // Quick Add Task
  const handleQuickAdd = () => {
    const quickTask = { 
      title: `Task ${tasks.length + 1}`, 
      status: 'Pending' 
    };
    dispatch(addTask(quickTask, token));
  };

  // Handle Delete Task
  const handleDeleteTask = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        const result = await dispatch(deleteTask(id, token));
        if (!result.success) {
          alert('Failed to delete task: ' + result.error);
        }
      } catch (err) {
        alert('An error occurred while deleting task');
      }
    }
  };

  // Handle Toggle Status
  const handleToggleStatus = (id, status) => {
    const newStatus = status === 'Pending' ? 'Completed' : 'Pending';
    dispatch(updateTask(id, newStatus, token));
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      {/* Header with Navigation */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">My Tasks</h1>
        <div className="flex items-center space-x-4">
          <span className="text-gray-600">Welcome!</span>
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition duration-200"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Task Management Buttons */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex space-x-2">
          <button
            onClick={handleQuickAdd}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition duration-200"
          >
            Quick Add
          </button>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition duration-200"
          >
            {showAddForm ? 'Cancel' : 'Add Task'}
          </button>
        </div>
        <div className="text-sm text-gray-500">
          {tasks.length} task{tasks.length !== 1 ? 's' : ''}
        </div>
      </div>

      {/* Add Task Form */}
      {showAddForm && (
        <div className="bg-white p-6 rounded-lg shadow-md mb-6 border border-gray-200">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">Add New Task</h2>
          
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleAddTask}>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2">
                Task Title *
              </label>
              <input
                type="text"
                value={newTask.title}
                onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter task title"
                required
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2">
                Status
              </label>
              <select
                value={newTask.status}
                onChange={(e) => setNewTask({ ...newTask, status: e.target.value })}
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="Pending">Pending</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            <div className="flex justify-end space-x-2">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-100 transition duration-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-blue-400 transition duration-200"
              >
                {loading ? 'Adding...' : 'Add Task'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Tasks List */}
      <div className="space-y-4">
        {tasks.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500 text-lg">No tasks found</p>
            <p className="text-gray-400 mt-2">Create your first task to get started!</p>
          </div>
        ) : (
          tasks.map((task) => (
            <div 
              key={task._id} 
              className={`bg-white p-4 rounded-lg shadow border-l-4 ${
                task.status === 'Completed' 
                  ? 'border-green-500 bg-green-50' 
                  : 'border-yellow-500'
              } hover:shadow-md transition duration-200`}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3">
                    <h3 className={`text-lg font-semibold ${
                      task.status === 'Completed' ? 'line-through text-gray-600' : 'text-gray-800'
                    }`}>
                      {task.title}
                    </h3>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      task.status === 'Completed' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {task.status}
                    </span>
                  </div>
                  {task.description && (
                    <p className="text-gray-600 mt-2 text-sm">{task.description}</p>
                  )}
                  <p className="text-xs text-gray-400 mt-2">
                    Created: {new Date(task.createdAt).toLocaleDateString()}
                  </p>
                </div>
                
                <div className="flex space-x-2 ml-4">
                  <button
                    onClick={() => handleToggleStatus(task._id, task.status)}
                    className={`px-3 py-2 text-sm font-medium rounded-lg transition duration-200 ${
                      task.status === 'Pending'
                        ? 'bg-yellow-500 hover:bg-yellow-600 text-white'
                        : 'bg-gray-500 hover:bg-gray-600 text-white'
                    }`}
                  >
                    {task.status === 'Pending' ? 'Complete' : 'Reopen'}
                  </button>
                  
                  <button
                    onClick={() => handleDeleteTask(task._id)}
                    className="px-3 py-2 bg-red-500 hover:bg-red-600 text-white text-sm font-medium rounded-lg transition duration-200"
                    title="Delete Task"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TaskList;