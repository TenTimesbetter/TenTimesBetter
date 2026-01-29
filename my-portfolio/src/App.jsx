import { useState } from 'react'
import NeonBackground from './pages/NeonBackground'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './pages/Hero'
import About from './pages/About'
import Projects from './pages/Projects'
import Contact from './pages/Contact' 
import './App.css'

function App() {


  return (
    <>
      <div>
        <NeonBackground>
          <Navbar />
          <Hero />
          <About />
          <Projects />
          <Contact />
          <Footer />
        </NeonBackground>
      </div>
    </>
  )
}

export default App
