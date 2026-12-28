//import logo from './logo.svg';
import './App.css';
import { Routes, Route } from 'react-router-dom';
import { Navbar } from './pages/navbar/navbar.js';
import { Home } from './pages/home/home.js';
import { Uma } from './pages/uma/uma.js';
<<<<<<< Updated upstream
=======
import { Search } from './pages/umas/umas.js';
>>>>>>> Stashed changes



function App() {
  return (
    <div className="App">
        <Routes>
          <Route path="/" element={<Navbar />}>
            <Route index element={<Home />} />
            <Route path="/uma/:id" element={<Uma />} />
          </Route>
        </Routes>
    </div>
  );
}

export default App;
