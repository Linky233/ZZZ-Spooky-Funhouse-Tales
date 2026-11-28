import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App';
import { GameViewport } from './components/GameViewport';
import './styles/game.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <GameViewport><App /></GameViewport>
  </React.StrictMode>,
);
