import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import EventsList from './components/EventsList';
import EventDetails from './components/EventDetails';
// import  EventCard  from './components/EventCard';
import Login from './components/Login';
import './App.css';
import { ok } from 'assert';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Eventix</h1>
      </header>

      <Router>
        <Routes>
          <Route path="/events" element={<EventsList />} />
          <Route path="/event/:id" element={<EventDetails />} />
          {/* הוספת שגיאה עבור ID שלא קיים */}
          <Route path="/" element={<Login />} />
      {/* <Route path="/events" element={<EventCard />} /> */}

          {/* <Route path="*" element={<div>404 Not Found</div>} /> */}
        </Routes>
      </Router>
    </div>
  );
}

export default App;