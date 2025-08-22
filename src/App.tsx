import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Header } from './components/Header';
import { Dashboard } from './pages/Dashboard';
import { TokenCreator } from './pages/TokenCreator';
import { ICOCreator } from './pages/ICOCreator';
import { Analytics } from './pages/Analytics';
import { VestingManager } from './pages/VestingManager';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-bg text-text">
        <Header />
        <main className="container mx-auto max-w-4xl px-4 py-lg">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/create-token" element={<TokenCreator />} />
            <Route path="/create-ico" element={<ICOCreator />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/vesting" element={<VestingManager />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;