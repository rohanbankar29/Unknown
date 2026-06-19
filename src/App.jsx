import React from 'react'
import Registration from './pages/Registration'
import LoginPage from './pages/LoginPage'
import { Route, Routes } from 'react-router-dom'
import Dashboard from './pages/Dashboard'

const App = () => {
  return (
    <Routes>
      <Route path='/' element={<Registration />} />
      <Route path='/login' element={<LoginPage />} />
      <Route path='/dashboard' element={<Dashboard />} />
    </Routes>
  )
}

export default App