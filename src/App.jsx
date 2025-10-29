import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import About from './pages/About'
import Home from './pages/Home'

function App() {
  return (
    <BrowserRouter>
    <header>
    <Link className="site-logo" to="/">#VanLife</Link>
    <nav>
<Link to="/about">About</Link>
<Link to="/Home">Home</Link>
    </nav>
    </header>
    <Routes>
      <Route path='/about' element={<About />}/>
      <Route path='/home' element={<Home />}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App
