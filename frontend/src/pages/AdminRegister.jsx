import axios from 'axios';
import { useState } from 'react'
import { useSnackbar } from 'notistack';
import { useNavigate } from "react-router-dom";
// import Spiner from "../components/Spiner";
import Title from "../components/register/Title";
import Labels from "../components/register/Labels";

const AdminRegister = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [comfirm, setComfirm] = useState("");
    const [image, setImage] = useState("");
    const [age, setAge] = useState("");
    const [gender, setGender] = useState("");
    const [phone, setPhone] = useState("");
    const [role, setRole] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { enqueueSnackbar } = useSnackbar();

    const handleUserSignup = () => {
        const formData = new FormData()
        formData.append('name', name )
        formData.append('email', email)
        formData.append('password', password)
        formData.append('comfirm', comfirm)
        formData.append('age', age);
        formData.append('gender', gender);
        formData.append('phone', phone);
        formData.append('role', role)
        formData.append('image', image)
        
        setLoading(true);
        axios
          .post("http://localhost:5000/admins/", formData)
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
  return (
    <>
         <Title title={"Sign-up"} />
        <div className="relative z-0 w-full mb-5 group">
          <input
            type="text"
            className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
            placeholder=" "
            required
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
            required
          />
          <Labels name={"Email Address"} />
        </div>
        {/* age */}
        <div className="relative z-0 w-full mb-5 group">
          <input
            type="text"
            className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
            placeholder=" "
            required
            onChange={(e) => setAge(e.target.value)}
          />
          <Labels name={"dd/mm/yy"} />
        </div>
        {/* gender */}
        <div className="relative z-0 w-full mb-5 group">
          <input
            type="text"
            className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
            placeholder=" "
            required
            onChange={(e) => setGender(e.target.value)}
          />
          <Labels name={"Gender"} />
        </div>
        {/* phone */}
        <div className="relative z-0 w-full mb-5 group">
          <input
            type="text"
            className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
            placeholder=" "
            required
            onChange={(e) => setPhone(e.target.value)}
          />
          <Labels name={"Eg- 09356375"} />
        </div>
        <div className="relative z-0 w-full mb-5 group">
          <input
            type="text"
            className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
            placeholder=" "
            required
            onChange={(e) => setRole(e.target.value)}
          />
          <Labels name={"Role"} />
        </div>
        {/* password */}
        <div className="grid md:grid-cols-2 md:gap-6">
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
          <div className="relative z-0 w-full mb-5 group">
            <input
              type="password"
              onChange={(e) => setComfirm(e.target.value)}
              className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
              placeholder=" "
              required
            />
            <Labels name={"Comfirm it"} />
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
    </>
  )
}

export default AdminRegister