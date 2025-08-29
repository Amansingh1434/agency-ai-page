import React, { useEffect } from 'react'
import assets from '../assets/assets'

const ThemeToggleBtn = ({ theme, setTheme }) => {

  useEffect(() => {
    const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches

    // FIX: only set from system if no theme already exists
    if (!theme) {
      setTheme(prefersDarkMode ? 'dark' : 'light')
    }
  }, [theme, setTheme])

  useEffect(() => {
    // Apply theme to <html>
    if (theme === 'dark') {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }

    // Save in localStorage
    if (theme) {
      localStorage.setItem('theme', theme)
    }
  }, [theme])

  return (
    <button>
      {theme === 'dark' ? (
        <img
          onClick={() => setTheme('light')}
          src={assets.sun_icon}
          className='size-8.5 border border-gray-500 rounded-full'
          alt="Light Mode"
        />
      ) : (
        <img
          onClick={() => setTheme('dark')}
          src={assets.moon_icon}
          className='size-8.5 p-1.5 border border-gray-500 rounded-full'
          alt="Dark Mode"
        />
      )}
    </button>
  )
}

export default ThemeToggleBtn
