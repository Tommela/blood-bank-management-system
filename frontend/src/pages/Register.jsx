import React, { useState } from 'react'
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Spiner from '../components/Spiner';
import bcrypt from 'bcryptjs';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // const handlePassword = async (e) => {
  //   setPassword(e.target.value);
  //   try {
  //     const saltRounds = 10;
  //     const hash = await bcrypt.hash(password, saltRounds);
  //     setPassword(hash);
  //   } catch (error) {
  //     console.error('Error hashing password:', error);
  //   }
  // }

  const handleUserSignin = () => {
    const data = {
      name,
      email,
      password,
    };
    setLoading(true);
    axios
      .post("http://localhost:5000/register/", data)
      .then(() => {
        setLoading(false);
        navigate("/")
      })
      .catch((e) => {
        console.log(e);
        setLoading(false);
      });
  }
  return (
    <div className=" p-4 w-96">
    <h1 className="text-3xl my-4"> Register</h1>
    {loading ? <Spiner /> : ""}
    <input
      className=" border-2 border-black px-4 py-2 w-full"
      type="text"
      value={name}
      onChange={(e) => setName(e.target.value)}
    />
    <input
      className=" border-2 border-black px-4 py-2 w-full"
      type="text"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
    />
    <input
      className=" border-2 border-black px-4 py-2 w-full"
      type="password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
    />
    <button className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800" onClick={handleUserSignin}>Save</button>
  </div>
  
  )
}

export default Register