import React from 'react'
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Register from './pages/Register';
import { UserProvider } from './context/UserContext';
import Admin from './pages/Admin';
import UpdateCamp from './components/admin/UpdateCamp';



const App = () => {
  return (
    <UserProvider>
      <Routes>
        <Route path='/' element={ <Home /> } ></Route>
        <Route path='/register' element={ <Register /> } ></Route>
        <Route path='/admin' element={ <Admin /> }> </Route>
        <Route path='/admin/update/:id' element={ <UpdateCamp /> }> </Route>
      </Routes>
    </UserProvider>
  )
}

export default App