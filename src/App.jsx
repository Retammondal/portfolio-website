import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Navbar from './components/layout/Navbar'

function App() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20">
        <section id="home" className="p-10">
          <h1 className="text-4xl font-heading">
            Welcome to my portfolio
          </h1>
        </section>
      </main>
    </>
  )
}

export default App