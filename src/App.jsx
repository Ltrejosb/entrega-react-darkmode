import { useState, useEffect } from 'react'
import Card from './components/Card.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'
import './App.css'

export default function App() {
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    document.body.className = theme
  }, [theme])

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light')

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <span className="logo">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-label="Logo DevProfile">
              <rect width="28" height="28" rx="8" fill="var(--color-primary)"/>
              <path d="M8 20 L14 8 L20 20" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
              <path d="M10 16 L18 16" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <span>DevProfile</span>
          </span>
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
        </div>
      </header>
      <main className="main-content">
        <Card />
      </main>
      <footer className="app-footer">
        <p>Hecho con React + Vite · Programación Front End · IPG 2026</p>
      </footer>
    </div>
  )
}