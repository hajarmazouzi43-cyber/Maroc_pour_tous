import React from 'react';
import {createRoot} from 'react-dom/client';
import './styles/base.css';
import './styles/components.css';
import './styles/screens.css';
import './styles/agent.css';
import App from './App.jsx';
createRoot(document.getElementById('root')).render(<App/>);
