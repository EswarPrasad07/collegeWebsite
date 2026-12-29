
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/home'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Departments from './pages/Department'
import About from './pages/About'
import Placements from './pages/Placement'
import Events from './pages/Events'
import Contact from './pages/Contact'



function App() {
 

  return (
    <>
      <Navbar />

      {/* Displays the page matching the current URL */}
      <Routes>
        <Route path="/" element={<Home/>} />
         <Route path="/about" element={<About />} /> 
         <Route path="/departments" element={<Departments/>}/>
         <Route path="/placements" element={<Placements />} />
         <Route path="/events" element={<Events />} />
         <Route path="/contact" element={<Contact/>} />   
      </Routes>

      {/* Footer appears on every page */}
      <Footer />
    </>
  )
}

export default App
