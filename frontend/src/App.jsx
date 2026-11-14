import React, { useState } from 'react'
import Navbar from './components/Navbar/Navbar'
import HomePage from './pages/HomePage/HomePage'

function App() {
  const [page, setPage] = useState('home')

  return (
    <div>
      <HomePage/>

    </div>
  )
}

export default App
