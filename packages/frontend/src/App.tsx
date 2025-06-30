import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import EventsList from './components/EventsList';
import EventDetails from './components/EventDetails';
import './App.css';
import { ok } from 'assert';
import UserEventsList from '../src/components/EventUserList';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Eventix</h1>
       
      </header>
      <Router>
        <Routes>
          <Route path="/" element={<EventsList />} />
          <Route path="/event/:id" element={<EventDetails />} />
          <Route path="/my-events" element={<UserEventsList />} />
          <Route path="*" element={<div>404 Not Found</div>} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;