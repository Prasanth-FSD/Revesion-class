import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Home from './Home'
import About from './About'
import Contact from './Contact'
import Header from './components/Header'
import AddUsers from './components/AddUsers'
import EditUsers from './components/EditUsers'

function App() {

  return (
    <>
   <AddUsers/>
   <EditUsers/>
    </>
  )
}

export default App
