import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import EventsList from './components/EventsList';
import EventDetails from './components/EventDetails';
import './App.css';

function App() {
  return (
    <div className="App">
      <Router>
        <header className="App-header">
          <h1 style={{ fontSize: '48px', margin: 0 }}>Eventix</h1>
          <div style={{ fontSize: '14px', opacity: 0.8 }}>
            {/* סטטוס בריאות יועבר מהקומפוננטה הפנימית */}
          </div>
        </header>

        <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
          <button
            style={{
              fontWeight: 'bold',
              margin: '20px',
              fontSize: '26px',
              padding: '8px 16px',
              backgroundColor: '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
            onClick={() => alert("כאן תוסיפי לוגיקה לפתיחת טופס הוספת אירוע")}
          >
            הוספת אירוע
          </button>
        </div>

        <main style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
          <Routes>
            <Route path="/" element={<EventsList />} />
            <Route path="/event/:id" element={<EventDetails />} />
            <Route path="*" element={<div>404 Not Found</div>} />
          </Routes>
        </main>
      </Router>
    </div>
  );
}

export default App;
