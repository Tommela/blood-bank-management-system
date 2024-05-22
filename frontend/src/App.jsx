import React from 'react'
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Register from './pages/Register';

const App = () => {
  return (
    <Routes>
      <Route path='/' element={ <Home /> } ></Route>
      <Route path='/register' element={ <Register /> } ></Route>
    </Routes>
  )
}

export default App