import axios from 'axios';
import { useState } from 'react'
import { useSnackbar } from 'notistack';
import { useNavigate } from "react-router-dom";
// import Spiner from "../components/Spiner";
import Title from "../components/register/Title";
import Labels from "../components/register/Labels";
import Spiner from "../components/Spiner";
import login_photo from "../assets/images/login.png";
import logo from '../assets/images/logo.jpg'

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

    const checkCompleteInfo = () => {
      if (!name || !email || !password || !comfirm || !age || !gender || !phone || !role || !image) {
        console.log(name, email, password, confirm, age, gender, phone, image)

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
        formData.append('role', role)
        formData.append('image', image)
        
        setLoading(true);
        axios
          .post("http://localhost:5001/admins/", formData)
          .then(() => {
            setLoading(false);
            navigate("/admin", { replace: true });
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
        <div className=" grid grid-cols-1 md:grid-cols-2 min-h-screen items-center gap-7">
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
              />
              <div className=" uppercase font-mono">Blood Bank</div>
            </div>
            {loading ? (
              <Spiner />
            ) :  (
              <>
                <Title title={"Add New Admin or Staff"} />
                <div className="relative z-0 w-full mb-5 group">
                  <input
                    value={name}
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
                    value={email}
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
                    type="date"
                    value={age}
                    className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                    placeholder=" "
                    required
                    onChange={(e) => setAge(e.target.value)}
                  />
                  <Labels name={"dd/mm/yy"} />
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
                    type="text"
                    value={phone}
                    className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                    placeholder=" "
                    required
                    onChange={(e) => setPhone(e.target.value)}
                  />
                  <Labels name={"Eg- 09356375"} />
                </div>
                {/* role */}
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  required
                  className=" mb-4 bg-gray-50 border border-gray-100 text-gray-700 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 "
                >
                  <option selected value="null">
                    Choose Role
                  </option>
                  <option value="admin">admin</option>
                  <option value="staff">staff</option>
                </select>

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
                  value={image[0]}
                  type="file"
                  onChange={(e) => setImage(e.target.files[0])}
                  className="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 dark:text-gray-400 focus:outline-none dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400"
                />
                <br />
                <button
                  className=" bg-black py-2 px-12 text-white font-mono"
                  onClick={handleUserSignup}
                >
                  Add
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

export default AdminRegister