import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import EventsList from './components/EventsList';
import EventDetails from './components/EventDetails';
// import  EventCard  from './components/EventCard';
import Login from './components/Login';
import './App.css';
import ChangePassword from './components/Password';


function App() {
  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <h1>Eventix</h1>
        </header>
        <Routes>
          <Route path="/events" element={<EventsList />} />
          <Route path="/event/:id" element={<EventDetails />} />

          <Route path="/" element={<ChangePassword />} />
          <Route path="*" element={<div>404 Not Found</div>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;