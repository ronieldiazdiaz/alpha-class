import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Footer from './components/Footer'
import Login from './pages/Auth/Login/Login'
import Signup from './pages/Auth/Signup/Signup'
import FeaturesCarousel from './components/FeaturesCarousel'
import Features from './components/Forms/SignupForm/Features/Features';
import Dashboard from './components/Dashboard/Dashboard';
import './App.css'

// Home page component
function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FeaturesCarousel /> {/* Aquí se muestra el carousel */}
        <Features />
          <Dashboard />
        </main>
      <Footer />
    </>
  );
}



function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
    </Routes>

  )
}

export default App
