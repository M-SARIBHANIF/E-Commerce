import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css'
import Header from './components/Header';
import Home from './pages/Home';
import ProductListing from './pages/ProductListing';
import Footer from './components/Footer';

function App() {
  return (
    <BrowserRouter>
      <Header/>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/ProductListing' element={<ProductListing />} />
      </Routes>
      <section>
        <Footer/>
      </section>
    </BrowserRouter>
  )
}

export default App;
