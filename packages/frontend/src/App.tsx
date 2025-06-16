import React, { useState, useEffect } from 'react';
import { Event } from '@eventix/shared';
import { apiService } from './services/api';
import EventCard from './components/EventCard';
import './App.css';
import { ok } from 'assert';
import { BrowserRouter , Routes, Route, Navigate } from "react-router-dom";
import Login from './components/Login';
import ProfilePage from './components/Proffile';
import  EventComponent  from './components/Event';
function App() {
 return (
    <>
  <BrowserRouter>
     <Routes >
      <Route path="/" element={<Login />} />
      <Route path="/events" element={<EventComponent />} />
      <Route path="/events/:id" element={<EventComponent />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
      <Route path="/event/:id" element={<EventComponent />} />
      <Route path="/event" element={<EventComponent />} />
     </Routes>
  </BrowserRouter>
     </>
  );
};

export default App;