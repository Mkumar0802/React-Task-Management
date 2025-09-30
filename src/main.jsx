import React from 'react';
import ReactDOM from 'react-dom/client'; // Must be from 'react-dom/client'
import { Provider } from 'react-redux';
import App from './App';
import store from '../src/redux/store'; // Import your Redux store
import './index.css'; // Make sure this line exists

ReactDOM.createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <App />
  </Provider>
)

