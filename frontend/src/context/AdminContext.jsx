import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from 'react-router-dom';

const AdminContext = createContext();

export const AdminProvider = ({ children }) => {
    const [currentAdmin, setCurrentAdmin] = useState(null);
    const navigate = useNavigate();

    console.log(currentAdmin)

    useEffect(() => {
        const storedUser = localStorage.getItem("currentAdmin");
        if (storedUser !== undefined) {
          const parsedUser = JSON.parse(storedUser);
          if (parsedUser) {
            setCurrentAdmin(parsedUser)
          }
        }
      }, []);

    const login = async (email, password) => {
        const data = {
            email,
            password,
          };
          console.log(data);
          try {
            const response = await axios.post("http://localhost:5001/admins/login", data)
            console.log(response);
            if (response.data.user) {
              const user = response.data.user;
              setCurrentAdmin(user)
              localStorage.setItem("currentAdmin", JSON.stringify(user));
              return null;
            } 
          } catch (e) {
            return e.response.data.message;
          }
    }

    const logout = () => {
        navigate("/");
        setCurrentAdmin(null);
        localStorage.removeItem("currentAdmin");
      };
  return (
    <AdminContext.Provider value={{ currentAdmin, login, logout }}>
        {children}
   </AdminContext.Provider>
  )
};

export const useAdmin = () => {
    return useContext(AdminContext);
};
