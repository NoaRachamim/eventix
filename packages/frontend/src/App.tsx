import { GoogleOAuthProvider } from '@react-oauth/google';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import './App.css';
import EventDetails from './components/EventDetails';
import EventsList from './components/EventsList';
import LinkGoogleAccount from './components/LinkGoogleAccount';

const CLIENT = 'http://480612303107-8hktn2197hvsaabtmvo9qqtulr0dv78c.apps.googleusercontent.com/'

function App() {
  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <h1>Eventix</h1>
        </header>
        <Routes>
          <Route path="/" element={<EventsList />} />
          <Route path="/event/:id" element={<EventDetails />} />
          <Route path="*" element={<div>404 Not Found</div>} />
        </Routes>
        <GoogleOAuthProvider clientId={process.env.REACT_APP_GOOGLE_CLIENT_ID!}>
          <div className="App">
            <LinkGoogleAccount />
          </div>
        </GoogleOAuthProvider>
      </div>
    </Router>
  );
}

export default App;