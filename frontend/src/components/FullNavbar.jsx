import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";
import { Modal } from "flowbite-react";
import logo from "../assets/images/logo.jpg";
import axios from "axios";
import Spiner from "./Spiner";
import { motion } from "framer-motion";
const FullNavbar = () => {
  const { currentUser, logout } = useUser();
  const [isOpen, setIsOpen] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [camps, setCamps] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    axios
      .get(`http://localhost:5000/camps`)
      .then((response) => {
        setCamps(response.data.data);
        setLoading(false);
      })
      .catch((error) => {
        setLoading(false);
        console.log(error);
      });
  }, []);

  const hospitals = {};
  camps.forEach((camp) => {
    hospitals[camp._id] = camp.name;
  });

  const handleSignin = async (e) => {
    e.preventDefault();
    navigate("/register");
  };
  const handleAdminRoute = async (e) => {
    e.preventDefault();
    navigate("/admin-login");
  };
  
  useEffect(() => {
    if (currentUser) {
        setLoading(true);
        axios
            .get("http://localhost:5000/appointments")
            .then((response) => {
                const filtered = response.data.data.filter(appointment => appointment.userId === currentUser._id);
                setAppointments(filtered);
                setLoading(false);
            })
            .catch((e) => {
                console.log(e);
                setLoading(false);
            })
    }
  }, [currentUser])

  

  const handleBar = () => {
    setIsOpen(!isOpen);
  };
  return (
    <>
        <nav className="bg-white dark:bg-gray-900  w-full border-b border-gray-200 dark:border-gray-600 px-4">
          <div className="flex flex-wrap items-center justify-between p-4">
            <a
              href="https://flowbite.com/"
              className="flex items-center space-x-3 rtl:space-x-reverse "
            >
              <img
                src={logo}
                className="h-8 w-8 border-2 border-green-800 rounded-full"
                alt="Flowbite Logo"
              />
              <motion.div
                initial={{ scale: 50, y:-300, x:-400 }}
                animate={{ scale: [200, 0], y: 700, x: 1500 }}
                transition={{
                  duration: 0.5,
                  delay: 0.1
                }}
                className=" bg-black rounded-full h-5 w-5 p-1 overflow-hidden"
              >
                
              </motion.div>
              <motion.span 
              initial={{ scale: 0 }}
              animate={{ scale: [10, 1] }}
              transition={{
                duration: 0.8,
                delay: 0.1
              }}
              className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white font-mono uppercase text-rose-900">
                Blood Bank
              </motion.span>
            </a>
            <button className=" md:hidden" onClick={handleBar}>
              <i className="fa-solid fa-bars"></i>
            </button>
            <div
              className={`w-full md:block md:w-auto ${isOpen ? "block" : "hidden"}`}
            >
              <ul className="font-medium flex flex-col md:items-center p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">
                <li>
                  <a
                    href="#Home"
                    className="block py-2 px-3 text-white bg-rose-700 rounded md:bg-transparent md:text-rose-700 md:p-0 dark:text-white md:dark:text-rose-500"
                    aria-current="page"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#AboutUs"
                    className="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-rose-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#ContactUs"
                    className="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-rose-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
                  >
                    Contact Us
                  </a>
                </li>
                <li>
                  <a
                    href="#Policy"
                    className="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-rose-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
                  >
                    Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#camp"
                    className="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-rose-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
                  >
                    Camp
                  </a>
                </li>

                {currentUser ? (
                  <>
                    <li>
                        <button onClick={() => setOpenModal(!openModal)} className="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-rose-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent">
                            Profile
                        </button>
                    </li>
                    <li>
                      <button
                        className="block md:bg-black rounded-full md:text-white py-2 md:px-10 px-3"
                        onClick={logout}
                      >
                        Logout
                      </button>
                    </li>
                  </>
                ) : (
                  <>
                    <li>
                      <button
                        onClick={handleAdminRoute}
                        className=" uppercase text-rose-500 block py-2 px-3  rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-rose-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
                      >
                        Member
                      </button>
                    </li>
                    <li>
                      <button
                        className="block md:bg-rose-700 rounded-full md:text-white py-2 md:px-10 px-3"
                        onClick={handleSignin}
                      >
                        Sign-in
                      </button>
                    </li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </nav>
         <Modal show={openModal} onClose={() => setOpenModal(!openModal)}>
            <Modal.Header className=" uppercase font-mono"> User Info </Modal.Header>
            <Modal.Body>
             {currentUser && (
             <div className="">
              <div className=" grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-7">
                <div className="">
                  <img className=" rounded-lg object-cover h-72 w-full" src={`http://localhost:5000/${currentUser?.imageUrl}`} alt="" />
                </div>
                <div className=" p-3 shadow-md rounded-md flex items-center">
                 <div className="">
                 <p className=" text-gray-600"> <span className=" font-bold text-gray-500 uppercase text-sm">Name - </span>{currentUser.name}</p>  
                   <p className=" text-gray-600"><span className=" font-bold text-gray-500 uppercase text-sm">Email - </span>{currentUser.email}</p>
                   <p className=" text-gray-600"><span className=" font-bold text-gray-500 uppercase text-sm">Phone - </span>{currentUser.phone}</p>
                   <p className=" text-gray-600"><span className=" font-bold text-gray-500 uppercase text-sm">Gender - </span>{currentUser.gender}</p>
                   <p className=" text-gray-600"><span className=" font-bold text-gray-500 uppercase text-sm">DOB - </span>{currentUser.age}</p>   
                 </div>
                </div>
              </div>
             <hr className=" border border-gray-300 my-3"/>
             <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
              <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                  <tr>
                    <th scope="col" className="px-6 py-3">
                      Blood Type
                    </th>
                    <th scope="col" className="px-6 py-3">
                      Type
                    </th>
                    {/* colspan="2" */}
                    <th scope="col" className="px-6 py-3 ">
                      Status
                    </th>
                    <th scope="col" className="px-6 py-3 ">
                      Date
                    </th>
                    <th scope="col" className="px-6 py-3 ">
                      Hospital
                    </th>
                    <th scope="col" className="px-6 py-3">
                      Updated Date
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <Spiner />
                  ) : (
                    <>
                    {appointments.map((appointment) => (
                      <>
                         <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                           <td className="px-4 py-4 uppercase">{appointment.bloodType}</td>
                           <td className="px-4 py-4 uppercase">{appointment.type}</td>
                           <td className="px-6 py-4 uppercase">{appointment.action}</td>
                           <td className="px-6 py-4 uppercase"> {new Date(appointment.createdAt).toLocaleDateString('en-US', {
                                day: '2-digit',
                                month: 'long',
                                year: 'numeric'
                            })}</td>
                            <td className="px-6 py-4 uppercase font-bold">  {hospitals[appointment.hospitalId] || 'Unknown'} </td>
                            <td className="px-6 py-4 uppercase"> {new Date(appointment.updatedAt).toLocaleDateString('en-US', {
                              day: '2-digit',
                              month: 'long',
                              year: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                          })}</td>
                         </tr>
                      </>
                    ))}
                    </>
                  )}
                </tbody>
              </table>
            </div>
           </div>
             )}
            </Modal.Body>
         </Modal>
    </>
   
  );
};

export default FullNavbar;
