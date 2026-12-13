import { hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './app/App';
import './index.css';
import './app/motion.css';

const root = document.getElementById('root');
if (!root) throw new Error('The app root element was not found.');

hydrateRoot(root, <BrowserRouter><App /></BrowserRouter>);
