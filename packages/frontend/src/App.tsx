import { Route , Routes} from "react-router-dom";
import HomePage from "./components/HomePage";
import './App.css';
import { ok } from 'assert';


export default function App() {

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
    </Routes>
  );

}

