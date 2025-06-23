import React from 'react';
import { useState} from 'react';
import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import EventsList from './components/EventsList';
import EventDetails from './components/EventDetails';
import apiService from './services/apiServices'
import eventsService from './services/eventsService'

import './App.css';
import { ok } from 'assert';
import EventCard from './components/EventCard';
import { Event } from '@eventix/shared';


function App() {
  const [events, setEvents] = useState<Event[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [healthStatus, setHealthStatus] = useState<string>('checking...');

  useEffect(() => {
    loadEvents();
    checkHealth();
  }, []);

  const loadEvents = async () => {


    try {
      setLoading(true);
      setError(null);
      const fetchedEvents = await eventsService.getEvents();
      setEvents(fetchedEvents);

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load events');
    } finally {
      setLoading(false);
    }
  };

  const checkHealth = async () => {
    try {
      const health = await apiService.checkHealth();
      setHealthStatus(health.success ? 'healthy' : 'unhealthy');
    } catch (err) {
      setHealthStatus('unhealthy');
    }
  };

  const handleEventClick = async (event: Event) => {
    debugger
    console.log("aaa")
    try {
      const fullEvent = await eventsService.getEventById(event.id);
      setSelectedEvent(fullEvent);
    } catch (err) {
      console.error('Failed to fetch event details:', err);
    }
  };

  const clearSelection = () => {
    setSelectedEvent(null);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Eventix</h1>
        <div style={{ fontSize: '14px', opacity: 0.8 }}>
          Backend Status:{' '}
          <span
            style={{
              color: healthStatus === 'healthy' ? 'lightgreen' : 'salmon',
              fontWeight: 'bold',
            }}
          >
            {healthStatus}
          </span>
        </div>
      </header>

      <button
        style={{
          float: 'left',
          fontWeight: 'bold',
          margin: '5px 20px 20px',
          fontSize: '26px',
          padding: '8px 16px',
          backgroundColor: '#28a745',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
        }}
      >
        הוספת אירוע
      </button>

      <main style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
        {selectedEvent ? (
          <div>
            <button
              onClick={clearSelection}
              style={{
                marginBottom: '20px',
                padding: '8px 16px',
                backgroundColor: '#007bff',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
              }}
            >
              ← Back to Events
            </button>

            <h2>Event Details</h2>
            <EventCard event={selectedEvent} />
          </div>
        ) : (
          <div>
          </div>
        )}
      </main>
      <Router>
        <Routes>
          <Route path="/" element={<EventsList />} />
          <Route path="/event/:id" element={<EventDetails />} />
          {/* הוספת שגיאה עבור ID שלא קיים */}
          <Route path="*" element={<div>404 Not Found</div>} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;