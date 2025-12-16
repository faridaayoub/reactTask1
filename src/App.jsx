import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Portfolio from './pages/Portfolio'
import Portfolioimage from './pages/Portfolioimage'
import { BrowserRouter, Routes } from 'react-router'
import { Route } from 'react-router'
function App() {
  

  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/portfolio' element={<Portfolio/>}/>
        <Route path='/portfolioimage' element={<Portfolioimage/>}/>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
