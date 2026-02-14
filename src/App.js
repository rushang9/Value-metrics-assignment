import React from 'react'
import User from './component/User'
import { BrowserRouter, Route } from 'react-router-dom'
import Admin from './component/Admin'

const App = () => {
  return (
    <div>
      <User/>
      <Admin/>
    </div>
  )
}

export default App
