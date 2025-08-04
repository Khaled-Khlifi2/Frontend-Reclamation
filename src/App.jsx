import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from './components/AppLayout';
import Interventions from './pages/Interventions';
import Tickets from './pages/Tickets';
import Discussion from './pages/Discussion';
import DiscussionDetail from './pages/DiscussionDetail';
import MainContent from './pages/MainContent';

function App() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<Navigate to="/interventions" replace />} />
        <Route path="interventions" element={<Interventions />} />
        <Route path="discussion" element={<Discussion />} />
        <Route path="discussion/:clientId" element={<DiscussionDetail />} /> {/* NEW */}
        <Route path="/main" element={<MainContent />} />

        <Route path="tickets" element={<Tickets />} />
      </Route>
    </Routes>
  );
}

export default App;
