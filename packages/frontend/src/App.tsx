import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import EventsList from './components/EventsList';
import EventDetails from './components/EventDetails';
import MenuDisplay from './components/MenuDisplay';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App -100">
        <header className="App-header">
          <h1>Eventix</h1>
        </header>
        <MenuDisplay />
        <Routes>
          <Route path="/" element={<EventsList />} />
          <Route path="/event/:id" element={<EventDetails />} />
          <Route path="/menu/:eventId" element={<MenuDisplay />} />
          <Route path="*" element={<div>404 Not Found</div>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
