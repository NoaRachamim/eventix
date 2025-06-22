import {BrowserRouter as Router  , Routes, Route} from "react-router-dom";
import EventsList from "./components/EventsList";
import EventDetails from "./components/EventDetails";
import './App.css';

export default function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Eventix</h1>
        
      </header>
        <Routes>
          <Route path="/" element={<EventsList />} />
          <Route path="/event/:id" element={<EventDetails />} />
          {/* הוספת שגיאה עבור ID שלא קיים */}
          <Route path="*" element={<div>404 Not Found</div>} />
        </Routes>
    </div>
  );

}

