import { useState, useEffect } from 'react' 
import { useTheme } from 'hooks'

import './App.css'

function App() {
  const [darkMode, setDarkMode] = useTheme()

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode')
    } else {
      document.body.classList.remove('dark-mode')
    }
  }, [darkMode])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  return (
    <button onClick={toggleDarkMode}>
      {darkMode ? 'Light' : 'Dark'}
    </button>
  )
}

export default App