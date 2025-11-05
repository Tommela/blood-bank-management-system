import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Spiner from "../components/Spiner";
import login_photo from "../assets/images/login.png";
import Title from "../components/register/Title";
import Labels from "../components/register/Labels";
import { useUser } from "../context/UserContext";
import logo from '../assets/images/logo.jpg'
import { useSnackbar } from 'notistack';
import { motion } from "framer-motion";
// import bcrypt from 'bcryptjs';

const Register = () => {
  const { login } = useUser();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [comfirm, setComfirm] = useState("");
  const [image, setImage] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [showType, setShowType] = useState("register");
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  console.log(image);

  const handleHomeRoute = async (e) => {
    e.preventDefault();
    navigate("/");
  };

  const handleUserSignin = async (e) => {
    e.preventDefault();
    const message = await login(email, password);
    if (message) {
      // alert(message)
      enqueueSnackbar(message, {variant: 'error'});
    } else{
      enqueueSnackbar("Login Successful!", {variant: 'success'});
      navigate("/");
    }
    
  };

  const checkCompleteInfo = () => {
    if (!name || !email || !password || !comfirm || !age || !gender || !phone || !image) {
      enqueueSnackbar("Incomplete Registeration", { variant: 'error' });
      return true;
    }
  }

  const handleUserSignup = () => {
    const check = checkCompleteInfo();
    if (check) {
      return
    }
    const formData = new FormData()
    formData.append('name', name )
    formData.append('email', email)
    formData.append('password', password)
    formData.append('comfirm', comfirm)
    formData.append('age', age);
    formData.append('gender', gender);
    formData.append('phone', phone);
    formData.append('image', image)
    
    setLoading(true);
    axios
      .post("http://localhost:5001/users/", formData)
      .then(() => {
        setLoading(false);
        navigate("/");
        enqueueSnackbar("Register Successful!", {variant: 'success'});
      })
      .catch((e) => {
        enqueueSnackbar(e.response.data.message, {variant: 'error'});
        console.log(e);
        setLoading(false);
      });
  };

  const handleAgeRestriction = () => {
    const today = new Date();
    const limit = new Date(today.setFullYear(today.getFullYear() - 18));
    return limit.toISOString().split('T')[0];
  };
  return (
    <>
      <motion.div
        initial={{y: 0}}
        animate={{y: -1000}}
        exit={{y: 0}}
        transition={{
          duration: 0.6,
          delay: 0.1
        }}
        
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'black',
          zIndex: 9999, // Ensure it's on top
        }}
      />
      <motion.div 
       initial={{ y: 1000 }}
       animate={{ y:  0}}
       exit={{y: 0}}
       transition={{ duration: 0.5, delay: 0.2 }} 
      className=" grid grid-cols-1 md:grid-cols-2 min-h-screen items-center gap-7">
        <div className="hidden md:block ">
          <img
            src={login_photo}
            className=" min-h-screen object-cover"
            alt=""
          />
        </div>
        <div className="  col-span-1 p-7">
          <div className=" shadow-lg rounded-lg p-7 w-full">
            <div className=" flex justify-center text-center items-center py-5">
              <img
                src={logo}
                className="h-10 w-10 border-2 border-green-800 rounded-full"
                alt="Flowbite Logo"
              /><br/>
              <div className=" uppercase font-mono">Blood Bank</div>
            </div>
            {loading ? (
              <Spiner />
            ) : showType === "register" ? (
              <>
                <Title title={"Sign-up"} />
                <div className="relative z-0 w-full mb-5 group">
                  <input
                    type="text"
                    className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                    placeholder=" "
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  <Labels name={"Name"} />
                </div>
                {/* email */}
                <div className="relative z-0 w-full mb-5 group">
                  <input
                    type="email"
                    onChange={(e) => setEmail(e.target.value)}
                    className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                    placeholder=" "
                    value={email}
                    required
                  />
                  <Labels name={"Email Address"} />
                </div>
                {/* age */}
                <div className="relative z-0 w-full mb-5 group">
                  <input
                    type="date"
                    className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                    placeholder=" "
                    required
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    max={handleAgeRestriction()}
                  />
                  <Labels name={"Enter Date of Birth"} />
                </div>
                {/* gender */}
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  required
                  className=" mb-4 bg-gray-50 border border-gray-100 text-gray-700 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 "
                >
                  <option selected value="null">
                    Choose Gender
                  </option>
                  <option value="male">male</option>
                  <option value="female">female</option>
                  <option value="others">others</option>
                </select>
                {/* phone */}
                <div className="relative z-0 w-full mb-5 group">
                  <input
                    type="number"
                    className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                    placeholder=" "
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                  <Labels name={"Eg- 01234567891"} />
                </div>
                {/* password */}
                <div className="grid md:grid-cols-2 md:gap-6">
                  <div className="relative z-0 w-full mb-5 group">
                    <input
                      value={password}
                      type="password"
                      onChange={(e) => setPassword(e.target.value)}
                      className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                      placeholder=" "
                      required
                    />
                    <Labels name={"Password"} />
                  </div>
                  <div className="relative z-0 w-full mb-5 group">
                    <input
                      value={comfirm}
                      type="password"
                      onChange={(e) => setComfirm(e.target.value)}
                      className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                      placeholder=" "
                      required
                    />
                    <Labels name={"Confirmed Password"} />
                  </div>
                </div>
                {/* image file */}
                <input
                  type="file"
                  onChange={(e) => setImage(e.target.files[0])}
                  className="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 dark:text-gray-400 focus:outline-none dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400"
                />
                <br />
                <button
                  className=" bg-black py-2 px-12 text-white font-mono"
                  onClick={handleUserSignup}
                >
                  Sign-up
                </button>
                <button
                  className=" px-4 font-mono"
                  onClick={() => setShowType("signin")}
                >
                  Sign-in ?
                </button>
                <button
                  className=" px-2 font-mono text-red-600"
                  onClick={handleHomeRoute}
                >
                  Back To Home
                </button>
              </>
            ) : (
              <>
                <Title title={"Sign-in"} />
                 <div className="">
                 <div className="relative z-0 w-full mb-5 group">
                    <input
                      type="email"
                      onChange={(e) => setEmail(e.target.value)}
                      className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                      placeholder=" "
                      required
                    />
                    <Labels name={"Email Address"} />
                  </div>
                  <div className="relative z-0 w-full mb-5 group">
                    <input
                      type="password"
                      onChange={(e) => setPassword(e.target.value)}
                      className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                      placeholder=" "
                      required
                    />
                    <Labels name={"Password"} />
                  </div>
                  <div className=" w-full flex">
                  <button
                      className=" bg-black py-2 px-12 text-white font-mono"
                      onClick={handleUserSignin}
                    >
                      Sign-in
                    </button>
                    <button
                      className=" font-mono px-4"
                      onClick={() => setShowType("register")}
                    >
                      Register
                    </button>
                  </div>
                 </div>
              </>
            )}
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default Register;
