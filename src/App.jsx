import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

//about page
function About(){
  return(
    <h1>About page</h1>
  )
}

// Home page
function Home(){
  return(
    <h1>Home Page</h1>
  )
}
function App() {
  return (
    <BrowserRouter>
    <nav>
<Link to="/about">About</Link>
<Link to="/Home">Home</Link>
    </nav>
    <Routes>
      <Route path='/about' element={<About />}/>
      <Route path='/home' element={<Home />}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App
