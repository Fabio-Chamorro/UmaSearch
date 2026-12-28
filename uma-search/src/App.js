//import logo from './logo.svg';
import './App.css';
import { Routes, Route } from 'react-router-dom';
import { Navbar } from './pages/navbar/navbar.js';
import { Home } from './pages/home/home.js';
import { Test } from './pages/test/test.js';



function App() {
  return (
    <div className="App">
        <Routes>
          <Route path="/" element={<Navbar />}>
            <Route index element={<Home />} />
            <Route path="/test" element={<Test />} />
          </Route>
        </Routes>
    </div>
  );
}

export default App;
