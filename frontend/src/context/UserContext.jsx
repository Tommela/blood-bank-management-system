import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from 'react-router-dom';

const UserContext = createContext();
export const UserProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    const navigate = useNavigate();

    console.log(currentUser)

    useEffect(() => {
        const storedUser = localStorage.getItem("currentUser");
        if (storedUser !== undefined) {
          const parsedUser = JSON.parse(storedUser);
          if (parsedUser) {
            setCurrentUser(parsedUser)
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
            const response = await axios.post("http://localhost:5000/users/login", data)
            console.log(response);
            if (response.data.user) {
              const user = response.data.user;
              setCurrentUser(user)
              localStorage.setItem("currentUser", JSON.stringify(user));
              // return 'Login successful';
            } 
          } catch (e) {
            return e.response.data.message;
          }
    }

    const logout = () => {
        navigate("/");
        setCurrentUser(null);
        localStorage.removeItem("currentUser");
      };
  return (
    <UserContext.Provider value={{ currentUser, login, logout }}>
        {children}
   </UserContext.Provider>
  )
};

export const useUser = () => {
    return useContext(UserContext);
};