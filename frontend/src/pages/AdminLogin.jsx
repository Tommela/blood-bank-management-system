import { useState } from "react";
import { useSnackbar } from 'notistack';
import { useNavigate } from "react-router-dom";
import { useAdmin } from "../context/AdminContext";
import { motion } from "framer-motion"; 
const AdminLogin = () => {
  const { login } = useAdmin();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();

  
  const handleUserSignin = async (e) => {
    e.preventDefault();
    const message = await login(email, password);
    if (message) {
      enqueueSnackbar(message, {variant: 'error'});
    } else{
      enqueueSnackbar("Login Successful!", {variant: 'success'});
      navigate("/admin");
    }
    
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200">
      <motion.div 
       initial={{ y: 1000 }}
       animate={{ y:  [1000, -100, 0, 20, 0]}}
       transition={{ duration: 0.9, delay: 0.2 }} 
      className="bg-white rounded-lg grid grid-cols-1 md:grid-cols-2 max-w-4xl shadow-lg">
        <div className=" px-8 py-20">
          <h2 className="text-2xl font-semibold mb-6">Sign-in to Admin Dashboard</h2>
            <div className="mb-4">
              <label className="block text-gray-700">Email Address</label>
              <input
                type="email"
                placeholder="name@domain.com"
                onChange={(e) => setEmail(e.target.value)}
                className="w-full mt-2 p-3 border border-gray-500 rounded-lg hover:border-green-500 focus:green-blue-500 active:border-green-500 focus:outline-none"
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700">Password</label>
              <input
                type="password"
                placeholder="XXXXXXXXXXXX"
                onChange={(e) => setPassword(e.target.value)}
                className="w-full mt-2 p-3 border border-gray-500 rounded-lg hover:border-green-500 focus:green-blue-500 active:border-green-500 focus:outline-none"
              />
            </div>
            <div className="flex items-center mb-4">
              <input type="checkbox" id="keepLoggedIn" className="mr-2" />
              <label htmlFor="keepLoggedIn" className="text-gray-700">
                Keep me signed-in
              </label>
            </div>
            <button
              onClick={handleUserSignin}
              className="w-full bg-green-500 text-white p-3 rounded-lg hover:bg-green-600"
            >
              Sign-in
            </button>
        </div>
        <div className="relative flex items-center justify-center">
          <div className="absolute inset-y-8 left-0 w-1 border-l-2 border-gray-300"></div>
          <div className="w-full p-8 bg-white flex flex-col items-center justify-center">
            <div className="mb-4">
              <img
                src="https://i.pinimg.com/736x/dd/24/57/dd24574ef98628f7285aa28076f932d5.jpg"
                alt="Illustration"
                className=" h-48 w-56 object-cover"
              />
            </div>
            <h3 className="text-xl font-semibold">Don't have an account yet?</h3>
            <p className="text-gray-700 mt-4">
              Contact us at <a href="mailto:test@gmail.com" className="text-orange-500">test@gmail.com</a> and we will take care of everything!!
            </p>
            
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default AdminLogin;