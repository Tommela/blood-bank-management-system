import { useNavigate } from "react-router-dom";
import { useAdmin } from "../../context/AdminContext";
import { useEffect, useState } from "react";
import axios from "axios";
import Spiner from "../Spiner";


const Profile = () => {
  const navigate = useNavigate();
  const [userLength, setUsersLength] = useState('');
  const [adminLength, setAdminsLength] = useState('');
  const [appointmentLength, setAppointmentLength] = useState('');
  const [campLength, setCampLength] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    axios
        .get("http://localhost:5000/users")
        .then((response) => {
            setUsersLength(response.data.length);
            setLoading(false);
        })
        .catch((e) => {
            console.log(e);
            setLoading(false);
        })
  }, [])

  useEffect(() => {
    setLoading(true);
    axios
        .get("http://localhost:5000/admins")
        .then((response) => {
            setAdminsLength(response.data.length);
            setLoading(false);
        })
        .catch((e) => {
            console.log(e);
            setLoading(false);
        })
  }, [])

  useEffect(() => {
    setLoading(true);
    axios
      .get("http://localhost:5000/appointments")
      .then((response) => {
        setAppointmentLength(response.data.length);
        setLoading(false);
      })
      .catch((e) => {
        console.log(e);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    setLoading(true);
    axios
      .get("http://localhost:5000/camps")
      .then((response) => {
        setCampLength(response.data.length);
        setLoading(false);
      })
      .catch((e) => {
        console.log(e);
        setLoading(false);
      });
  }, []);


  const handleRegisterRoute = async (e) => {
    e.preventDefault();
    navigate("/admin-register");
  }
  return (
    <>
        <div className=' p-7'>
            <div className=" grid grid-cols-1 md:grid-cols-2 gap-4 items-center"> 
                <UserProfile />
                <div className="">
                    {/* for register */}
                    <div className="bg-white rounded-lg shadow-md p-6">
                      <h2 className="font-semibold text-lg">Register For New Member</h2>
                      <div className="mt-4">
                        <p className=" text-justify mb-2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis perspiciatis 
                          debitis quaerat quidem. Esse consectetur, cupiditate nobis alias eius obcaecati!</p>
                        <button  onClick={handleRegisterRoute} className="btn bg-red-700 hover:bg-red-800 text-white font-bold py-2 px-4 rounded">
                          Add New Member
                        </button>
                      </div>
                    </div>
                    {/* for something */}
                    <div className="bg-white rounded-lg shadow-md p-6 mt-4">
                      <h2 className="font-semibold text-lg">Mini Dashboard</h2>
                      <div className="mt-4">
                        <div className="flex items-center justify-between bg-lime-400 py-3 px-2">
                          <p className="text-white">Total Member</p>
                          <p className="text-white"> {adminLength} </p>
                        </div>
                        <hr className="my-4 border-t border-gray-200 "  />
                        <div className="flex items-center justify-between bg-lime-500 py-3 px-2">
                          <p className="text-white">Total Customers</p>
                          <p className="text-white"> {userLength} </p>
                        </div>
                        <hr className="my-4 border-t border-gray-200" />
                        <div className="flex items-center justify-between bg-lime-600 py-3 px-2">
                          <p className="text-white">Total Appointments</p>
                          <p className="text-white"> {appointmentLength} </p>
                        </div>
                        <hr className="my-4 border-t border-gray-200" />
                        <div className="flex items-center justify-between bg-lime-700 py-3 px-2">
                          <p className="text-white">Total Camps and Hospitals</p>
                          <p className="text-white"> {campLength} </p>
                        </div>
                      </div>
                    </div>
                </div>
            </div>
        </div>
    </>
  )
}

const UserProfile = () => {
  const { currentAdmin } = useAdmin()
    return (
      <>
        {currentAdmin && (
          <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex flex-col items-center">
            <img
              className="rounded object-cover w-96 h-72 shadow-lg"
              src={`http://localhost:5000/${currentAdmin?.imageUrl}`}
              alt="Profile"
            />
            <h1 className="mt-4 font-semibold text-lg">My profile</h1>
            <div className="flex w-full justify-between">
              <div></div> {/* Empty div for alignment */}
              <p className="text-gray-500 text-sm">Account Creted Date: {new Date(currentAdmin.createdAt).toLocaleDateString('en-US', {
                  day: '2-digit',
                  month: 'long',
                  year: 'numeric'
              })} </p>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-center justify-between">
              <p className="text-gray-500">User Name - {currentAdmin.name} </p>
            </div>
            <hr className="my-4 border-t border-gray-200" />
            <div className="flex items-center justify-between">
              <p className="text-gray-500"> Phone - {currentAdmin.phone} </p>
            </div>
            <hr className="my-4 border-t border-gray-200" />
            <div className="flex items-center justify-between">
              <p className="text-blue-500">Email - {currentAdmin.email} </p>
            </div>
            <hr className="my-4 border-t border-gray-200" />
            <div className="mt-4 flex items-center justify-between">
              <p className="text-gray-500">Role - {currentAdmin.role}</p>
            </div>
            <hr className="my-4 border-t border-gray-200" />
            <div className="mt-4 flex items-center justify-between">
              <p className="text-gray-500">DOB - {currentAdmin.age}</p>
            </div>
          </div>
         
          </div>
        )}
      </> 
    );
  };

export default Profile