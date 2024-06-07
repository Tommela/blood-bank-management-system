
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Register from './pages/Register';
import { UserProvider } from './context/UserContext';
import Admin from './pages/Admin';
import UpdateCamp from './components/admin/UpdateCamp';
import AdminRegister from './pages/AdminRegister';
import AdminLogin from './pages/AdminLogin';
import { AdminProvider } from './context/AdminContext';




const App = () => {
  return (
    <UserProvider>
    <AdminProvider>
      <Routes>
        <Route path='/' element={ <Home /> } ></Route>
        <Route path='/register' element={ <Register /> } ></Route>
        <Route path='/admin-register' element={ <AdminRegister /> } ></Route>
        <Route path='/admin-login' element={ <AdminLogin /> } ></Route>
        <Route path='/admin' element={ <Admin /> }> </Route>
        <Route path='/admin/update/:id' element={ <UpdateCamp /> }> </Route>
      </Routes>
    </AdminProvider>
    </UserProvider>
  )
}

export default App