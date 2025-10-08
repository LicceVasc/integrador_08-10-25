import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Nav from './Components/Nav/Nav.jsx';
import Trucks from './Components/botoes/foodTrucks/trucks.jsx';

import Header from './Components/Header/Header.jsx';
import Body from './Components/Body/Body.jsx';
import Footer from './Components/Footer/Footer.jsx';
import './App.css';

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={
          <>
            <Nav />
            <Body />
          </>
        } />
        <Route path="/trucks" element={<Trucks />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;