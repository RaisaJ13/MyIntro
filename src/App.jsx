import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import { Routes, Route } from 'react-router-dom';
import Education from './Pages/Education';
import Projects from './Pages/Project';
import Contact from './Pages/Contact';
import Home from './Pages/Home';

function App() {
  return (
    <div>
      <h1 className="text-3xl font-bold underline text-purple-500">Hi!Myself Raisa</h1>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/education" element={<Education />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  )
}

export default App