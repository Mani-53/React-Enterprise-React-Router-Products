import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Products from './Products'
import Nav from './Nav'
import Recipes from './Recipes'
import { Outlet } from 'react-router-dom'
import Hero from './Hero'

function App() {

  return (
    <>
      <Nav></Nav>
      <Outlet />
    </>
  )
}

export default App
