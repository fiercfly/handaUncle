import React from 'react';
import { Upload, History } from 'lucide-react';
import { ViewState } from '../types';

interface HeaderProps {
  view: ViewState;
  setView: (view: ViewState) => void;
}

export const Header: React.FC<HeaderProps> = ({ view, setView }) => {
  return (
    <header style={{ marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, letterSpacing: '-0.025em' }}>
          Receipt<span style={{ color: 'var(--primary)' }}>Analyzer</span>
        </h1>

        <p style={{ color: 'var(--text-muted)' }}>Professional document extraction service.</p>
      </div>
      <div style={{ display: 'flex', gap: '1rem' }}>
        <button 
          className={`btn ${view === 'upload' ? 'btn-primary' : 'btn-ghost'}`} 
          onClick={() => setView('upload')}
        >
          <Upload size={18} /> Upload
        </button>
        <button 
          className={`btn ${view === 'history' ? 'btn-primary' : 'btn-ghost'}`} 
          onClick={() => setView('history')}
        >
          <History size={18} /> History
        </button>
      </div>
    </header>
  );
};
